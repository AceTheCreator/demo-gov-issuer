import type { NextConfig } from "next";

// Everything here runs at request time (live EUDIPLO calls), so Cache
// Components stay off and the classic dynamic rendering model applies.
const nextConfig: NextConfig = {};

export default nextConfig;
