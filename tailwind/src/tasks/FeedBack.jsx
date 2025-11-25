let Feedback=()=>{
    return(
        <>
        <div class=" bg-[#20272d] flex justify-center h-180 items-center">
    <div class="h-[60vh] w-[40%] bg-[#465257] rounded-[30px] m-auto mt-[140px] p-[18px]" id="main-box"  > 
        <div class="w-[15%] h-[8vh] bg-[#4a5a62] flex justify-center items-center rounded-full" id="icon">👍
            <p class="text-[#cc5c5c]"><i class="fa-solid fa-thumbs-up"></i></p>
        </div>
        <div class="w-full h-[22vh] mt-[22px]" id="data">
            <p class="text-[#ffffff] text-[24px] mt-[8px]">Your Opinion Matters!</p>
            <p class="text-[#b0bec5] text-[15px] mt-[15px]">Your feedback helps us enhance the services. Please rate us based on your experience.</p>
        </div>
        <div class="flex items-center justify-between mt-[10px]" id="numbers">
            <div class="bg-[#4a5a62] text-[#b0bec5] w-[15%] h-[7vh] flex justify-center items-center rounded-full">1</div>
            <div class="bg-[#4a5a62] text-[#b0bec5] w-[15%] h-[7vh] flex justify-center items-center rounded-full">2</div>
            <div class="bg-[#4a5a62] text-[#b0bec5] w-[15%] h-[7vh] flex justify-center items-center rounded-full">3</div>
            <div class="bg-[#4a5a62] text-[#b0bec5] w-[15%] h-[7vh] flex justify-center items-center rounded-full">4</div>
            <div class="bg-[#4a5a62] text-[#b0bec5] w-[15%] h-[7vh] flex justify-center items-center rounded-full">5</div>
        </div>
        <div id="submit">
            <button class="w-[100%] h-[6vh] border-2 border-[#cc5c5c] bg-[#cc5c5c] rounded-[30px] mt-[25px]">SUBMIT</button>
        </div>
    </div>
    </div>

        
        
        </>
    )
}
export default Feedback