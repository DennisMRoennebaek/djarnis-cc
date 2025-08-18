import Image from 'next/image';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';

export default function Footer() {
    return (
        <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://www.linkedin.com/in/dennis-r%C3%B8nneb%C3%A6k-90616812b/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <LinkedInIcon />
          <div className="opacity-70">LinkedIn</div>
        </a>
        <div className="opacity-50">|</div>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://github.com/DennisMRoennebaek"
          target="_blank"
          rel="noopener noreferrer"
        >
          <GitHubIcon />
          <div className="opacity-70">GitHub</div>
        </a>
      </footer>
    )
}