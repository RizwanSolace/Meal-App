'use client'
import {useRef,useState} from 'react'
import Image from 'next/image'
import classes from './image-picker.module.css'

export default function ImagePicker({label,name}){
    const [pickedImage,setPickedImage]=useState();
    const input=useRef();
    function handleClick(){
        input.current.click();
    }
    function handleChange(event){
        const file=event.target.files[0]
        if (!file){
            setPickedImage(null)
            return;
        }
        const fileReader=new FileReader();
        fileReader.onload=()=>{
          setPickedImage(fileReader.result)
        }
        fileReader.readAsDataURL(file);

    }
    return(
    <div className={classes.picker}>
           <label htmlFor={name}>{label}</label>
           <div className={classes.preview}>
            {!pickedImage && <p>No image picked</p>}
            {pickedImage && <Image src={pickedImage} alt="The image filled by user" fill/>}
           </div>
           <div className={classes.controls}>
              <input type="file" ref={input} className={classes.input} id={name} accept="image/png,image/jpeg" onChange={handleChange} name={name}/>
            </div>
            <button className={classes.button} type="button" onClick={handleClick} >Click to upload</button>
        </div>
    )
}
