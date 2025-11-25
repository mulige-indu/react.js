const MultipleEventHandler = () => {
    let successfulpayment=()=>{
        console.log("payment done successfully");
    }
    let currentBalance=()=>{
        console.log(20000);
    }
    let debitedMessage=()=>{
        console.log("10000 debited");
    }
  return (
    <>
        <button onClick={()=>{successfulpayment();currentBalance();debitedMessage()}}>Make Payment</button>
        <button onClick={successfulpayment} onMouseEnter={currentBalance} onMouseLeave={debitedMessage}>Click Me</button>
        
    </>
  )
}

export default MultipleEventHandler