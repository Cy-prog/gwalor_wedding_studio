import {
  BookOpen,
  Camera,
  Clapperboard,
  Film,
  Heart,
  Plane,
  Smartphone,
  Sparkles,
  Users,
  Video,
} from 'lucide-react';

export function ServiceIcon({ name, className = 'w-6 h-6 text-gold' }: { name: string; className?: string }) {
  switch (name) {
    case 'Camera':
      return <Camera className={className} />;
    case 'Users':
      return <Users className={className} />;
    case 'Heart':
      return <Heart className={className} />;
    case 'Film':
      return <Film className={className} />;
    case 'Video':
      return <Video className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Clapperboard':
      return <Clapperboard className={className} />;
    case 'Plane':
      return <Plane className={className} />;
    case 'BookOpen':
      return <BookOpen className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    default:
      return <Camera className={className} />;
  }
}
