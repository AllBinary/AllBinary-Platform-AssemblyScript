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
// import org.allbinary.image.GameFeatureImageCacheFactory

@global export class ImageCreationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.image.ImageCreationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageCreationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageCreationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageCreationUtil.jclinitDone = true;
        ImageCreationUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ImageCreationUtil | null = null;
    static get instance(): ImageCreationUtil | null {
        ImageCreationUtil.jclinit();
        return ImageCreationUtil.jv_instance;
    }
    static set instance(value: ImageCreationUtil | null) {
        ImageCreationUtil.jclinit();
        ImageCreationUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageCreationUtil.jv_instance = new ImageCreationUtil().jinit_ImageCreationUtil_0();
    }
    

    static getInstance(): ImageCreationUtil | null {
        return ImageCreationUtil.instance;
    }
    

    jinit_ImageCreationUtil_0(): ImageCreationUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    createImageWH(width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        let image: Image | null = jnp<ImageCache | null>(GameFeatureImageCacheFactory.getInstance()).get(jnp(JObject.jclassOf(this)).getName(), width, height); if (JThrowable.pending !== null) return null;
        return image;
    }
    

    createImage(width: i32, height: i32, maxScaleX: f32, maxScaleY: f32): Image | null {
        if (JThrowable.pending !== null) return null;
        let image: Image | null = jnp<ImageCache | null>(GameFeatureImageCacheFactory.getInstance()).get(jnp(JObject.jclassOf(this)).getName(), JMath.toInt(((<f32>(width)) * maxScaleX)) + 1, JMath.toInt(((<f32>(height)) * maxScaleY)) + 1); if (JThrowable.pending !== null) return null;
        return image;
    }
}

