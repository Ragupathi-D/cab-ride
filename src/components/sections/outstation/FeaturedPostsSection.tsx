'use client';

export default function FeaturedPostsSection() {
  const featuredPost = {
    title: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
    excerpt: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.',
    author: 'John Doe',
    date: 'May 23, 2022',
    image: '/white-house.png',
  };

  const allPosts = [
    {
      id: 1,
      title: '8 Figma design systems that you can download for free today.',
      author: 'John Deo',
      date: 'Aug 23, 2021',
    },
    {
      id: 2,
      title: '8 Figma design systems that you can download for free today.',
      author: 'John Doe',
      date: 'Aug 23, 2021',
    },
    {
      id: 3,
      title: '8 Figma design systems that you can download for free today.',
      author: 'John Doe',
      date: 'Aug 23, 2021',
    },
    {
      id: 4,
      title: '8 Figma design systems that you can download for free today.',
      author: 'John Doe',
      date: 'Aug 23, 2021',
    },
  ];

  return (
    <section className="w-full bg-white py-8 sm:py-12 md:py-16 lg:py-20">
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-4 md:px-10 lg:px-[100px]">
        <div className="flex flex-col lg:flex-row gap-6 sm:gap-8 items-stretch">
          {/* Left Column - Featured Post (2/3 width) */}
          <div className="flex-1 lg:flex-[2] w-full flex flex-col">
            {/* Featured Post Label */}
            <p
              className="text-left text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 sm:mb-3"
              style={{
                fontFamily: 'Manrope, sans-serif',
                lineHeight: '100%',
                letterSpacing: '0%',
                fontWeight: 600,
                fontStyle: 'normal',
                verticalAlign: 'middle',
                color: '#181A1F', // Dark gray/black
              }}
            >
              Featured Post
            </p>

            {/* Featured Post Image */}
            <div className="mb-6 rounded-lg overflow-hidden">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Author and Date */}
            <div className="mb-4 flex items-center gap-2">
              <span
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  fontStyle: 'normal',
                  lineHeight: '100%',
                  letterSpacing: '0px',
                }}
              >
                By {featuredPost.author}
              </span>
              <span
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  fontStyle: 'normal',
                  lineHeight: '100%',
                  letterSpacing: '0px',
                  color: '#9CA3AF', // Light gray
                }}
              >
                |
              </span>
              <span
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  fontSize: '14px',
                  fontWeight: 500,
                  fontStyle: 'normal',
                  lineHeight: '100%',
                  letterSpacing: '0px',
                  color: '#9CA3AF', // Light gray
                }}
              >
                {featuredPost.date}
              </span>
            </div>

            {/* Post Title */}
            <h3
              className="mb-4 text-xl sm:text-2xl md:text-3xl lg:text-4xl"
              style={{
                fontFamily: 'Manrope, sans-serif',
                lineHeight: '110%',
                letterSpacing: '-0.5px',
                fontWeight: 600,
                fontStyle: 'normal',
                color: '#181A1F', // Dark gray/black
              }}
            >
              {featuredPost.title}
            </h3>

            {/* Excerpt */}
            <p
              className="mb-6 text-sm sm:text-base"
              style={{
                fontFamily: 'Manrope, sans-serif',
                lineHeight: '150%',
                letterSpacing: '0px',
                fontWeight: 400,
                fontStyle: 'normal',
                color: '#6B7280', // Dark gray
              }}
            >
              {featuredPost.excerpt}
            </p>

            {/* Read More Button */}
            <button
              className="text-white font-semibold transition-opacity hover:opacity-90 text-sm sm:text-base"
              style={{
                background: 'linear-gradient(97.84deg, #1FA175 -6.93%, #094F38 97.93%)',
                fontFamily: 'Manrope, sans-serif',
                fontWeight: 600,
                color: '#FFFFFF',
                border: 'none',
                cursor: 'pointer',
                padding: '8px 16px',
                borderRadius: '35px',
                width: '150px',
                height: '45px',
              }}
            >
              Read More
            </button>
          </div>

          {/* Right Column - All Posts (1/3 width) */}
          <div className="flex-1 w-full flex flex-col mt-8 lg:mt-0">
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl"
                style={{
                  fontFamily: 'Manrope, sans-serif',
                  lineHeight: '100%',
                  letterSpacing: '0%',
                  fontWeight: 600,
                  fontStyle: 'normal',
                  verticalAlign: 'middle',
                  color: '#181A1F', // Dark gray/black
                }}
              >
                All Posts
              </h2>
              <a
                href="#"
                className="hover:underline text-sm sm:text-base"
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 400,
                  lineHeight: '28px',
                  letterSpacing: '0px',
                }}
              >
                View All
              </a>
            </div>

            {/* Post Listings */}
            <div className="flex flex-col gap-4">
              {allPosts.map((post) => (
                <div
                  key={post.id}
                  className="rounded-lg p-4 bg-white cursor-pointer hover:opacity-90 transition-opacity"
                >
                  {/* Author and Date */}
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '14px',
                        fontWeight: 500,
                        fontStyle: 'normal',
                        lineHeight: '100%',
                        letterSpacing: '0px',
                      }}
                    >
                      By {post.author}
                    </span>
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '14px',
                        fontWeight: 500,
                        fontStyle: 'normal',
                        lineHeight: '100%',
                        letterSpacing: '0px',
                        color: '#9CA3AF', // Light gray
                      }}
                    >
                      |
                    </span>
                    <span
                      style={{
                        fontFamily: 'Manrope, sans-serif',
                        fontSize: '14px',
                        fontWeight: 500,
                        fontStyle: 'normal',
                        lineHeight: '100%',
                        letterSpacing: '0px',
                        color: '#9CA3AF', // Light gray
                      }}
                    >
                      {post.date}
                    </span>
                  </div>

                  {/* Post Title */}
                  <h4
                    className="text-base sm:text-lg md:text-xl lg:text-2xl"
                    style={{
                      fontFamily: 'Manrope, sans-serif',
                      lineHeight: '120%',
                      letterSpacing: '0px',
                      fontWeight: 600,
                      fontStyle: 'normal',
                      color: '#181A1F', // Dark gray/black
                    }}
                  >
                    {post.title}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

