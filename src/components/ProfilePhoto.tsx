import { profile, profileImage } from '../data/portfolioData'

interface ProfilePhotoProps {
  className?: string
}

export default function ProfilePhoto({ className = '' }: ProfilePhotoProps) {
  if (profileImage) {
    return (
      <img
        src={profileImage}
        alt={`Portrait of ${profile.name}`}
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div
      role="img"
      aria-label={`${profile.name} profile photo`}
      className={`flex h-full w-full items-center justify-center bg-surface font-heading text-6xl font-bold ${className}`}
    >
      <span className="gradient-text">{profile.initials}</span>
    </div>
  )
}
