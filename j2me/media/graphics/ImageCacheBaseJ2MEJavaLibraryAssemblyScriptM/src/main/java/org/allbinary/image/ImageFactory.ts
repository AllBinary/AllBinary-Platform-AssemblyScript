/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
 *  
 * By agreeing to this license you and any business entity you represent are 
 * legally bound to the AllBinary Open License Version 1 legal agreement. 
 *  
 * You may obtain the AllBinary Open License Version 1 legal agreement from 
 * AllBinary or the root directory of AllBinary's AllBinary Platform repository. 
 *  
 * Created By: Travis Berthelot 
 *   
 */
// Generated Code Do Not Modify
// package org.allbinary.image
// import java.io.InputStream
// import javax.microedition.lcdui.Image
// import org.allbinary.MIDPUtil

//ImageCacheBaseJavaLibrary - J2ME
@global export class ImageFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.image.ImageFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageFactory.jclinitDone = true;
        ImageFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ImageFactory | null = null;
    static get instance(): ImageFactory | null {
        ImageFactory.jclinit();
        return ImageFactory.jv_instance;
    }
    static set instance(value: ImageFactory | null) {
        ImageFactory.jclinit();
        ImageFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageFactory.jv_instance = new ImageFactory().jinit_ImageFactory_0();
    }

    jinit_ImageFactory_0(): ImageFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): ImageFactory | null {
        return ImageFactory.instance;
    }
    

    createImageUrl(url: string | null): Image | null {
        if (JThrowable.pending !== null) return null;
        return Image.createImage_1(url);
    }
    

    createImage(caller: string | null, width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        return jnp<MIDPUtil | null>(MIDPUtil.getInstance()).createImageWH(width, height);
    }
    

    createImageFromInputStream_2(key: Object | null, inputStream: JInputStream | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let image: Image | null = jnp<MIDPUtil | null>(MIDPUtil.getInstance()).createImageFromInputStream(inputStream); if (JThrowable.pending !== null) return null;
        return image;
    }
    

    createImageFromInputStream_1(inputStream: JInputStream | null): Image | null {
        if (JThrowable.pending !== null) return null;
        return jnp<MIDPUtil | null>(MIDPUtil.getInstance()).createImageFromInputStream(inputStream);
    }
}

