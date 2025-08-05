from rest_framework import serializers
from .models import Course, Category, Lesson, Material, Enrollment, QuestionAnswer


class CategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = Category
        fields = ['id', 'title', 'is_active', 'created_at', 'updated_at']

class CourseSerializer(serializers.ModelSerializer):
    category = CategorySerializer(read_only=True)          # nested representation
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=Category.objects.filter(is_active=True),
        source='category',
        write_only=True
    )

    class Meta:
        model = Course
        fields = [ 
            'id',
            'title',
            'description',
            'price',
            'duration',
            'is_active',
            'category',
            'category_id',
            'created_at',
            'updated_at',
            ]
    read_only_fields = ['created_at', 'updated_at']

    def create(self, validated_data):
        # Pop category from validated_data because category_id is write_only
        category = validated_data.pop('category')
        course = Course.objects.create(category=category, **validated_data)
        return course

class LessonSerializer(serializers.ModelSerializer):
    class Meta:
        model = Lesson
        fields = '__all__'
class MaterialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Material
        fields = '__all__'

class EnrollmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Enrollment
        fields = '__all__'

class QuestionAnswerSerializer(serializers.ModelSerializer):
    class Meta:
        model = QuestionAnswer
        fields = '__all__'