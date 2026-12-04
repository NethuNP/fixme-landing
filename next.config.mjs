/** Static site: `next build` writes plain HTML/CSS/JS to out/, hostable anywhere. */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: false,
};
export default nextConfig;
