export const LargerSpinner=()=>{
    return(
        <div className="flex items-center justify-center h-full">
  <div className="w-10 h-10 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
</div>
    )
}



export const SimpleSpinner=()=>{
    return(
  <div className="flex items-center justify-center h-full">
  <div className="w-6 h-6 border-2 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
</div>
    )
}

export const ModernDotsLoader=()=>{
    return(
<div className="flex items-center justify-center space-x-2 h-full">
  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"></div>
  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-150"></div>
  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-300"></div>
</div>
    )
}