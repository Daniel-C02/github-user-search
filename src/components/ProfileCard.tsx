import React from 'react';
import type { GithubUser } from '../types/github';
import { IconLocation, IconWebsite, IconTwitter, IconCompany } from './Icons.tsx';

/*
 * Profile card component props.
 */
interface ProfileCardProps {
    // GitHub's user object fetched from the API
    user: GithubUser;
}

/*
 * Reusable component for displaying user profile links.
 */
const InfoItem = ({ icon, text, url }: { icon: React.ReactNode; text: string | null; url?: string | null }) => {
    // Check if the component should be active or in a disable state
    const isAvailable = text && text.trim() !== '';
    // Base content, applying opacity if data is not available
    const content = (
        <div className={`flex items-center gap-4 ${!isAvailable ? 'opacity-65' : ''}`}>
            {icon}
            <span className="text-body text-text dark:text-text break-all">
                {isAvailable ? text : 'Not Available'}
            </span>
        </div>
    );

    // Put the content in a link if it's not disabled and if the url is valid
    if (isAvailable && url) {
        return (
            <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                {content}
            </a>
        );
    }
    return content;
};

/**
 * Renders the main user profile card with all details.
 */
export const ProfileCard: React.FC<ProfileCardProps> = ({ user }) => {
    // Format the 'created_at' date
    const joinedDate = new Date(user.created_at).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

    // Fallback if the user's bio is empty
    const bio = user.bio || "This profile has no bio";

    // Helper to ensure blog URLs are absolute
    const getBlogUrl = (blog: string | null) => {
        if (!blog) return null;
        return (blog.startsWith('http://') || blog.startsWith('https://')) ? blog : `//${blog}`;
    };

    /**
     * Helper function to transform url's according to project spec
     */
    const blogUrl = getBlogUrl(user.blog);
    const twitterUrl = user.twitter_username ? `https://twitter.com/${user.twitter_username}` : null;
    const companyUrl = user.company ? `https://github.com/${user.company.replace('@', '')}` : null;

    return (
        <div className="bg-card dark:bg-card rounded-2xl shadow-lg p-6 md:p-10 lg:p-12 mt-4 md:mt-6">
            <div className="flex gap-5 md:gap-9">
                {/* User Avatar */}
                <img src={user.avatar_url} alt={`${user.login} avatar`} className="w-[70px] h-[70px] md:w-[117px] md:h-[117px] rounded-full flex-shrink-0" />
                <div className="w-full">
                    {/* Header section */}
                    <div className="flex-1 lg:grid lg:grid-cols-2 lg:items-start">
                        <div>
                            <h1 className="text-text-alt dark:text-text text-h3 md:text-h1 font-bold">{user.name || user.login}</h1>
                            <p className="text-primary text-h4 md:text-h3">@{user.login}</p>
                        </div>
                        <p className="text-body text-text dark:text-text mt-1 lg:mt-2 lg:text-right">Joined {joinedDate}</p>
                    </div>
                    {/* Bio section */}
                    <div className="mt-8">
                        <p className={`text-body text-text dark:text-text leading-relaxed ${!user.bio ? 'opacity-75' : ''}`}>
                            {bio}
                        </p>
                        {/* User page info */}
                        <div className="bg-bg dark:bg-bg rounded-xl flex justify-between py-4 px-8 mt-8">
                            <div>
                                <p className="text-h4 text-text dark:text-text">Repos</p>
                                <p className="text-h2 text-text-alt dark:text-text font-bold">{user.public_repos}</p>
                            </div>
                            <div>
                                <p className="text-h4 text-text dark:text-text">Followers</p>
                                <p className="text-h2 text-text-alt dark:text-text font-bold">{user.followers}</p>
                            </div>
                            <div>
                                <p className="text-h4 text-text dark:text-text">Following</p>
                                <p className="text-h2 text-text-alt dark:text-text font-bold">{user.following}</p>
                            </div>
                        </div>
                        {/* User info links */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-5 mt-8">
                            <InfoItem
                                icon={<IconLocation className="fill-text dark:fill-text"/>}
                                text={user.location}
                            />
                            <InfoItem
                                icon={<IconWebsite className="fill-text dark:fill-text"/>}
                                text={user.blog}
                                url={blogUrl}
                            />
                            <InfoItem
                                icon={<IconTwitter className="fill-text dark:fill-text"/>}
                                text={user.twitter_username}
                                url={twitterUrl}
                            />
                            <InfoItem
                                icon={<IconCompany className="fill-text dark:fill-text"/>}
                                text={user.company?.replace('@', '') ?? null}
                                url={companyUrl}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};