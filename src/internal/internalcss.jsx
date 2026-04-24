function internalcss(){
    const style1={
        color:"blue",
        border:"2px solid blue",
        margin:"10px"
    }
    return(
        <div>
            <style>
                {
                    `
                    .heading{
                        color:blue;
                        border:2px solid blue;
                        margin:10px
                    }
                    
                    `
                }
            </style>
            <h2 className="heading">INTERNAL</h2>
            <h2 style={style1}>INTERNAL</h2>
        </div>
    )
}export default internalcss