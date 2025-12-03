import React from 'react'
import { useRouter } from 'next/router';

const ProjectDetails = () => {
    const router = useRouter();
    console.log(router.query);
    console.log(router.pathname);
  return (
    <div>ProjectDetails</div>
  )
}

export default ProjectDetails