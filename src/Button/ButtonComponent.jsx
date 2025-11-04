import styles from './Button.module.css'

function ButtonComponent(){

    const styles={
        backgroundColor:"cadetblue",
        color: "white",
        border: "none",
        padding: "10px 20px",
        borderRadius: "5px",
        cursor: "pointer"
    }
    return (
        // <div>
        //     <button className={styles.button}>Click Me</button>          //modular css
        // </div>
        <div>
            <button style={styles}>Click Me</button>
        </div>
    )
}
export default ButtonComponent;