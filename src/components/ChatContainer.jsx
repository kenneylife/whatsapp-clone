import React from 'react'
import viteImage from '../assets/vite.svg'

const ChatContainer = () => {
  return (
    <div className='flex gap-2 scrollbar-thin scrollbar-thumb-[#4f585e71] flex-col h-[calc(100vh-134px)] overflow-y-scroll pt-4'>
        {/* chat */}
        {
            [1,2,3,4,5,6,7,8,].map(() => (
            <div className='flex cursor-pointer items-center hover:bg-[#4f585e71] rounded-xl p-2 gap-2'>
                <div className='w-12.5 h-12.5 bg-amber-400 rounded-full flex items-center justify-center'>
                    <img src={viteImage} className='w-full h-full block object-contain' width={28} height={28} alt="" />
                </div>
                <div className='pr-2 flex flex-col flex-1 items-center justify-between'>
                    <div className='flex items-center justify-between w-full'>
                        <p className='text-[#fafafa]'>Ebrumede FC</p>
                        <p className='text-[#21c063] text-xs'>13:42</p>
                    </div>
                    <div className='flex items-center justify-between w-full'>
                        <p className='text-[#fafafa]'>Yes na since that day</p>
                        <p className='bg-[#21c063] text-[#0a0a0a] flex items-center justify-center w-5 h-5 font-semibold rounded-full text-xs'>1</p>
                    </div>
                </div>
            </div>
            ))
        }
    </div>
  )
}

export default ChatContainer