
import Image from 'next/image';
import { getProfileData } from '@/lib/profile';
import { transformGoogleDriveUrl } from '@/lib/utils';

export default async function AboutPage() {
  const profileData = await getProfileData();
  return (
    <div className="container max-w-3xl py-16 animate-fade-in">
      <div className="flex flex-col items-center text-center">
         <Image
            src={transformGoogleDriveUrl(profileData.imageUrl)}
            alt={`Foto profil ${profileData.name}`}
            width={150}
            height={150}
            data-ai-hint={profileData.imageHint}
            className="rounded-full shadow-lg aspect-square object-cover mb-8"
            priority
          />
        <h1 className="text-4xl md:text-5xl font-serif font-medium tracking-tight mb-6">
          {profileData.name}
        </h1>
        <div
            className="prose-styling max-w-2xl text-center"
            dangerouslySetInnerHTML={{ __html: profileData.bio }}
        />
      </div>
    </div>
  );
}
