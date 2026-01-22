export interface HeroProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  typewriterTexts?: string[];
  ctaText?: string;
  onCtaClick?: () => void;
}

export interface HeroSectionProps {
  className?: string;
}
