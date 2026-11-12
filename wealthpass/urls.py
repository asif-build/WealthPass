"""
URL configuration for wealthpass project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from claims import views
import forms_guide.views
from django.contrib import admin
from django.urls import path, include, re_path
from django.conf import settings
from django.views.static import serve
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path("scan/", views.scan_document, name="scan"),
    path("setu-test/", views.setu_test, name="setu_test"),
    path(
        "setu-callback/",
        views.setu_callback,
        name="setu_callback"
    ),
    path('', include('accounts.urls')),
    path('', include('notifications.urls')),
    path('guide/', include('forms_guide.urls')),
    path('energy/', include([path('', forms_guide.views.energy_benchmark_view, name='energy_benchmark_root')])),
    path('', include('claims.urls')),
    re_path(r'^(?P<path>wealthpass-.*\.png|favicon.*|apple-touch-icon.*|assets/.*)$', serve, {'document_root': settings.STATICFILES_DIRS[0]}),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

handler404 = 'claims.views.custom_404'

