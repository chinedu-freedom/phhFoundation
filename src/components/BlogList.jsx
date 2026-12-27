"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Calendar, User, Clock, ChevronRight } from "lucide-react";
import Pagination from "@/components/Pagination";

export default function BlogList({ posts = [] }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;

  // Categories list
  const categories = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

  // Filter posts
  const filteredPosts = posts.filter((post) => {
    const matchesCategory = selectedCategory === "All" || post.category === selectedCategory;
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Featured post is the most recent one (if any)
  const featuredPost = filteredPosts.length > 0 ? filteredPosts[0] : null;
  const standardPosts = filteredPosts.slice(1);
  const listPosts = searchQuery !== "" || selectedCategory !== "All" ? filteredPosts : standardPosts;
  const paginatedPosts = listPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="space-y-12">
      {/* Featured Post Card */}
      {featuredPost && searchQuery === "" && selectedCategory === "All" && (
        <div className="relative rounded-3xl overflow-hidden border border-slate-100 dark:border-zinc-800/80 bg-white dark:bg-zinc-900 shadow-[0_15px_50px_rgba(0,0,0,0.035)] group">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8">
            {/* Image */}
            <div className="lg:col-span-7 relative w-full h-56 sm:h-72 lg:h-96 rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-950">
              <Image
                src={featuredPost.image || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=1200"}
                alt={featuredPost.title}
                fill
                className="object-cover group-hover:scale-[1.01] transition-transform duration-300"
                priority
              />
            </div>

            {/* Details */}
            <div className="lg:col-span-5 flex flex-col justify-between py-2">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xxs font-bold text-blue-700 dark:bg-blue-950/50 dark:text-blue-400 uppercase tracking-wider">
                    Featured
                  </span>
                  <span className="text-xxs font-bold text-zinc-400 uppercase tracking-wider">
                    {featuredPost.category}
                  </span>
                </div>

                <h2 className="text-xl lg:text-2xl font-extrabold text-zinc-900 dark:text-white font-poppins group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
                  <Link href={`/blog/${featuredPost.slug}`}>
                    {featuredPost.title}
                  </Link>
                </h2>

                <p className="text-sm leading-6 text-zinc-500 dark:text-zinc-400 line-clamp-4">
                  {featuredPost.content}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-850 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xxs font-semibold text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" /> {featuredPost.authorName}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    {new Date(featuredPost.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>

                <Link
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 shrink-0"
                >
                  Read Article <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters Bar */}
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between border-b border-zinc-200 dark:border-zinc-800 pb-8">
        {/* Search Input */}
        <div className="relative w-full md:max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-zinc-400">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            placeholder="Search news & blog..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full rounded-2xl border border-zinc-200 bg-white/80 py-3.5 pl-11 pr-10 text-sm text-zinc-900 placeholder-zinc-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-zinc-850 dark:bg-zinc-900 dark:text-white dark:placeholder-zinc-500 dark:focus:bg-zinc-800"
          />
        </div>

        {/* Category filters */}
        <div className="flex flex-nowrap overflow-x-auto no-scrollbar gap-2 pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={`shrink-0 whitespace-nowrap flex items-center gap-2 rounded-3xl cursor-pointer px-4 py-2.5 text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/15"
                  : "bg-white text-zinc-600 border border-zinc-200 hover:bg-zinc-50 dark:bg-zinc-900 dark:text-zinc-400 dark:border-zinc-800 dark:hover:bg-zinc-850"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {paginatedPosts.map((post) => (
          <article
            key={post.id}
            className="flex flex-col bg-white dark:bg-zinc-900 border border-slate-100/70 dark:border-zinc-800/80 rounded-3xl overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.025)] hover:shadow-[0_20px_40px_rgba(59,130,246,0.04)] hover:-translate-y-0.5 transition-all duration-300 group"
          >
            {/* Image */}
            <div className="relative aspect-video bg-zinc-100 dark:bg-zinc-950">
              <Image
                src={post.image || "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600"}
                alt={post.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute top-4 left-4 rounded-full bg-blue-600/90 backdrop-blur px-3 py-1 text-xxs font-bold text-white uppercase tracking-wider">
                {post.category}
              </div>
            </div>

            {/* Details */}
            <div className="flex-1 p-6 flex flex-col justify-between">
              <div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400 line-clamp-3">
                  {post.content}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3 text-xxs font-semibold text-zinc-400">
                  <span className="flex items-center gap-1.5">
                    <User className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" /> {post.authorName}
                  </span>
                  <span className="flex items-center gap-1.5 shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                    {new Date(post.createdAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 shrink-0"
                >
                  Read Article <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}

        {filteredPosts.length === 0 && (
          <div className="col-span-full py-16 text-center">
            <p className="text-sm text-zinc-400">No blog posts found matching your criteria.</p>
          </div>
        )}
      </div>

      <Pagination
        currentPage={currentPage}
        totalItems={listPosts.length}
        pageSize={pageSize}
        onPageChange={(page) => {
          setCurrentPage(page);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}
