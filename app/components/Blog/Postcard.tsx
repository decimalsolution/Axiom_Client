import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

interface PostCardProps {
  imageURL: string;
  category: string;
  title: string;
  slug: string;
  authorName?: string;
}

const PostCard: React.FC<PostCardProps> = ({ imageURL, category, title, slug }) => {
  return (
    <div className="relative overflow-hidden group hover:shadow-lg transition-shadow duration-300 rounded-3xl border">
      <Link href={`/blogs/${slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden rounded-3xl">
          <Image
            src={imageURL}
            alt={title}
            className="w-full object-cover aspect-video transition-transform duration-500 group-hover:scale-105"
            width={460}
            height={291}
            unoptimized
          />
        </div>

        {/* Details */}
        <div className="mt-5 px-1 pb-2">
          {/* Category */}
          <p className="uppercase text-[14px] font-semibold text-[#000] hover:text-[var(--Blue-Color)]">
            {category}
          </p>

          {/* Title */}
          <h3 className="mt-2 text-xl sm:text-[24px] font-semibold text-[#1E1E1E] line-clamp-2 transition-colors duration-300 hover:text-[var(--Blue-Color)]">
            {title}
          </h3>

          {/* Read More */}
          <div className="flex items-center justify-between mt-6">
            <div className="flex items-center gap-x-2 text-[var(--Blue-Color)]">
              <span className="text-[18px] font-semibold group-hover:underline underline-offset-4">
                Read Full Blog
              </span>
              <ArrowRight size={16} />
            </div>

            {/* Future: Sharing Icons */}
            {/* <div className="hidden md:flex gap-2">
              <FiSend className="cursor-pointer hover:text-blue-500 transition" />
            </div> */}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PostCard;
