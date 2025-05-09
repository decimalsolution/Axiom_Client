// lib/socialMedia.ts
export interface SocialMediaData {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedIn?: string;
    primaryEmail?: string;
    primaryContact?: string;
    primaryAddress?: string;
  }
  
  export async function getSocialMedia(): Promise<SocialMediaData> {
    // This is where you'd fetch from your CMS, database, or API
    // For now, I'll provide static data - replace with your actual data source
    return {
      facebook: "https://facebook.com/yourpage",
      twitter: "https://twitter.com/yourhandle",
      instagram: "https://instagram.com/yourprofile",
      linkedIn: "https://linkedin.com/company/yourcompany",
      primaryEmail: "connect@axiomsolinc.com",
      primaryContact: "+1 (123) 456-7890",
      primaryAddress: "2768 Sepulveda Blvd #1062, Torrance, CA 90505, USA"
    };
  }