
import { getProfileData } from '@/lib/profile';
import { NextResponse } from 'next/server';

export const revalidate = 0;

export async function GET() {
    // Data is fetched from static placeholder data now
  const profileData = await getProfileData();
  return NextResponse.json(profileData);
}
