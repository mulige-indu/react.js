let Task=()=>{
    let mystyle={
        border:"2px solid black",
        height:"300px",
        width:"300px",
        backgroundColor:"black",
        color:"white",
         borderRadius:"20px",
          display:"flex",
          flexDirection:"column",
          padding:"20px"
    }
    let butt={
        backgroundColor:"orange",
        border:"2px solid black",
        height:"30px",
        width:"290px",
        align:"center",
          borderRadius:"20px"
    }
    let as={
        // border:"2px solid red",
        display:"flex",
        justifyContent:"space-Around"
        

    }//frontend mentor,colorzilla chrome extension
    let d={
        border:"2px solid",
        height:"25px",
        width:"25px",
        borderRadius:"50px",
        textAlign:"center",
        backgroundColor:"silver"
    }
    return<>
        <section style={mystyle}>
            <h6 style={d}>⭐</h6>
            <span>How did we do?</span><br />
            <span>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur quo nihil adipisci eos architecto maiores, asperiores magni eum amet distinctio.</span>
          <br />  <aside style={as}>
                <div style={d}>A</div>
                <div style={d}>B</div>
                <div style={d}>C</div>
                <div style={d}>D</div>
                <div style={d}>E</div>
            </aside><br />
            <button style={butt}>
                SUBMIT
            </button>
        </section>
    </>
}
export default Task