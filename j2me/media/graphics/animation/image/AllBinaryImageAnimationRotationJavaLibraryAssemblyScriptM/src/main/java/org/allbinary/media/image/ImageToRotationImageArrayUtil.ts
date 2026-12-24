/*
 *
 * AllBinary Open License Version 1
 * Copyright (c) 2011 AllBinary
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
// package org.allbinary.media.image
// import javax.microedition.lcdui.Image

@global export class ImageToRotationImageArrayUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.image.ImageToRotationImageArrayUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageToRotationImageArrayUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageToRotationImageArrayUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageToRotationImageArrayUtil.jclinitDone = true;
        ImageToRotationImageArrayUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ImageToRotationImageArrayUtil | null = null;
    static get instance(): ImageToRotationImageArrayUtil | null {
        ImageToRotationImageArrayUtil.jclinit();
        return ImageToRotationImageArrayUtil.jv_instance;
    }
    static set instance(value: ImageToRotationImageArrayUtil | null) {
        ImageToRotationImageArrayUtil.jclinit();
        ImageToRotationImageArrayUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageToRotationImageArrayUtil.jv_instance = new ImageToRotationImageArrayUtil().jinit_ImageToRotationImageArrayUtil_0();
    }
    

    static getInstance(): ImageToRotationImageArrayUtil | null {
        return ImageToRotationImageArrayUtil.instance;
    }
    

    jinit_ImageToRotationImageArrayUtil_0(): ImageToRotationImageArrayUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    generate(image: Image | null, angleIncrement: i32, totalAngle: i32): StaticArray<Image | null> | null {
        if (JThrowable.pending !== null) return null;
        let imageRotationUtil: ImageRotationUtil | null = ImageRotationUtil.getInstance(); if (JThrowable.pending !== null) return null;
        let totalFrames: i32 = jidiv(<i32>(totalAngle), <i32>(angleIncrement)); if (JThrowable.pending !== null) return null;
        let imageArray: StaticArray<Image | null> | null = new StaticArray<Image | null>(totalFrames);
        JArrays.put(imageArray, 0, image); if (JThrowable.pending !== null) return null;
        for (let index: i32 = 1; index < totalFrames; index++) {
            JArrays.put(imageArray, index, imageRotationUtil!.createRotatedImage(image, index * angleIncrement)); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return imageArray;
    }
}

