"use client"
import { useState } from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  onClick: () => void;
  'aria-controls': string;
  'aria-expanded': boolean;
  'aria-label': string;
}

const ModalVideo: React.FC = () => {
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const buttonProps: ButtonProps = {
    onClick: () => setModalOpen(true),
    'aria-controls': 'modal',
    'aria-expanded': modalOpen,
    'aria-label': 'Watch the video',
  };

  return (
    <div className="relative font-inter antialiased">
      <main className="relative h-40 flex flex-col justify-center rounded-2xl bg-slate-50 overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
          <div className="flex justify-center">
            {/* Modal video component */}
            <div className={`${modalOpen? '' : 'hidden'}`}>
              {/* Video thumbnail */}
              <button {...buttonProps}>
                <img className="rounded-3xl shadow-2xl transition-shadow duration-300 ease-in-out" src="https://cruip-tutorials.vercel.app/modal-video/modal-video-thumb.jpg" width="768" height="432" alt="Modal video thumbnail" />
                {/* Play icon */}
                <svg className="absolute pointer-events-none group-hover:scale-110 transition-transform duration-300 ease-in-out" xmlns="http://www.w3.org/2000/svg" width="72" height="72">
                  <circle className="fill-white" cx="36" cy="36" r="36" fillOpacity=".8" />
                  <path className="fill-indigo-500 drop-shadow-2xl" d="M44 36a.999.999 0 0 0-.427-.82l-10-7A1 1 0 0 0 32 29V43a.999.999 0 0 0 1.573.82l10-7A.995.995 0 0 0 44 36V36c0.001 0.001 0 0Z" />
                </svg>
              </button>
              {/* Modal backdrop */}
              <motion.div
                className="fixed inset-0 z-[99999] bg-black bg-opacity-50"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setModalOpen(false)}
                aria-hidden="true"
              ></motion.div>
              {/* Modal dialog */}
              <motion.div
                id="modal"
                className="fixed inset-0 z-[99999] flex px-4 md:px-6 py-6"
                role="dialog"
                aria-modal="true"
                aria-hidden={!modalOpen}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
              >
                <div className="max-w-5xl mx-auto h-full flex items-center">
                  <div className="w-full max-h-full rounded-3xl shadow-2xl aspect-video bg-black overflow-hidden" onClick={() => setModalOpen(false)}>
                    <video width="1920" height="1080" loop controls autoPlay>
                      <source src="https://cruip-tutorials.vercel.app/modal-video/video.mp4" type="video/mp4" />
                     
                    </video>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ModalVideo;
