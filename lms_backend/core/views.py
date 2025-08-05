from rest_framework import viewsets, permissions, status
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter
from .models import Category, Course
from .serializers import CategorySerializer, CourseSerializer
from rest_framework.permissions import IsAuthenticated


class CategoryViewSet(viewsets.ModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def create(self, request, *args, **kwargs):
        if getattr(request.user, 'role', None) != 'admin':
            return Response({'detail': 'Only admin can create categories.'}, status=403)
        return super().create(request, *args, **kwargs)


class CourseViewSet(viewsets.ModelViewSet):
    serializer_class = CourseSerializer
    permission_classes = [IsAuthenticated]
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_fields = ['category', 'is_active']
    search_fields = ['title', 'description']
    ordering_fields = ['created_at', 'price']
    queryset = Course.objects.all().order_by('-id') 
    

    def get_queryset(self):
        user = self.request.user
        role = getattr(user, 'role', None)
        if role == 'admin':
            return Course.objects.all()
        elif role == 'teacher':
            return Course.objects.filter(instructor=user)
        elif role == 'student':
            return Course.objects.filter(is_active=True)
        return Course.objects.none()

    def perform_create(self, serializer):
        role =  getattr(self.request.user, 'role', None)
        if role not in ['teacher', 'admin']:
            raise PermissionError("Only teachers and admins can create courses.")
        serializer.save(instructor=self.request.user)

    def perform_update(self, serializer):
        course = self.get_object()
        if self.request.user != course.instructor:
            raise PermissionError("You can only update your own courses.")
        serializer.save(instructor=self.request.user)

    def destroy(self, request, *args, **kwargs):
        course = self.get_object()
        if request.user != course.instructor:
            return Response({'detail': 'Only the course owner can delete this course.'}, status=403)
        return super().destroy(request, *args, **kwargs)
