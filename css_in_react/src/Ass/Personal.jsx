import style from './personal.module.css'

let Personal=()=>{

    return<>
        <section id={style.s1}>
            <aside id={style.a1}>
                <table >
                    <tr>
                        <td className={style.d1}>1</td>
                        <td>STEP1 <br /><span>YOUR INFO</span></td>
                    </tr><br />
                    <tr>
                        <td className={style.d1}>2</td>
                        <td>STEP2 <br /><span>SELECT PLAN</span></td>
                    </tr><br />
                    <tr>
                        <td className={style.d1}>3</td>
                        <td>STEP3 <br /><span>ADD-ONS</span></td>
                    </tr><br />
                    <tr>
                        <td className={style.d1}>4</td>
                        <td>STEP4 <br /><span>SUMMARY</span></td>
                    </tr>
                </table>
            </aside>
            <aside id={style.a2}>
                <h1>Personal info</h1>
                <p className={style.c1}>please provide your name,email,address, and phone number</p><br />
                <label htmlFor="">Name</label><br />
                <input type="text" name="" id={style.d2} placeholder='e.g.Stephen King'/><br /><br />
                <label htmlFor="">Email Address</label><br />
                <input type="text" name="" id={style.d3} placeholder='e.g.stephenking@lorem.com'/><br /><br />
                <label htmlFor="">Phone Number</label><br />
                <input type="text" name="" id={style.d4} placeholder='e.g+1234 567 890'/>
                <div id={style.d5}><button>Next Step</button></div>
            </aside>
        </section>
    </>
}
export default Personal