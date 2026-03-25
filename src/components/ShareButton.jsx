import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { FacebookShareButton, FacebookIcon ,WhatsappShareButton, WhatsappIcon } from "react-share";

const ShareButton = () => {
    const [open, setOpen] = useState(false);
    const shareUrl = window.location.href; // current page URL 

    // copy link function
    const copyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    toast.success("Link copied!");
  };

  return (
    <div>

    <button onClick={() => setOpen(!open)}>
        SHARE
    </button>


    {/* Simple Popup all share option  on One Click */}
      {open && (
        <div className='border p-2'>
          
          <WhatsappShareButton url={shareUrl}>
            {/* <button>WhatsApp</button> */}
            <WhatsappIcon size={32} round />
          </WhatsappShareButton>

          <br /><br />

          <FacebookShareButton url={shareUrl}>
            {/* <button>Facebook</button> */}
             <FacebookIcon size={32} round />
          </FacebookShareButton>

          <br /><br />

          <button onClick={copyLink}>Copy Link</button>

        </div>

      )}




     {/* <FacebookShareButton hashtag="#reactshare" url={shareUrl} aria-label="Share this page on Facebook">
        <FacebookIcon size={32} round />
    </FacebookShareButton>

    <WhatsappShareButton title="Read this next" url={shareUrl} aria-label="Share on WhatsApp">
        <WhatsappIcon size={32} round />
    </WhatsappShareButton>; */}

    </div>
  )
}

export default ShareButton
