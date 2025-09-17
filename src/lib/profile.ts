
import { cache } from 'react';
import { placeholderProfile } from './placeholder-data';

export interface ProfileData {
    name: string;
    imageUrl: string;
    imageHint: string;
    bio: string;
}

export const getProfileData = cache(async (): Promise<ProfileData> => {
    // Returns static data instead of fetching from Firebase
    return Promise.resolve(placeholderProfile);
});
