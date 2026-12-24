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
// package org.allbinary.image
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image

@global export class PreResourceImageUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.image.PreResourceImageUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PreResourceImageUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); PreResourceImageUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PreResourceImageUtil.jclinitDone = true;
        PreResourceImageUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: PreResourceImageUtil | null = null;
    static get instance(): PreResourceImageUtil | null {
        PreResourceImageUtil.jclinit();
        return PreResourceImageUtil.jv_instance;
    }
    static set instance(value: PreResourceImageUtil | null) {
        PreResourceImageUtil.jclinit();
        PreResourceImageUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        PreResourceImageUtil.jv_instance = new PreResourceImageUtil().jinit_PreResourceImageUtil_0();
    }

    jinit_PreResourceImageUtil_0(): PreResourceImageUtil {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): PreResourceImageUtil | null {
        return PreResourceImageUtil.instance;
    }
    

    encapsulate(image: Image | null): Image | null {
        return image;
    }
    

    updateGL(gl: GL | null, image: Image | null): void {
    }
    

    update(graphics: Graphics | null, image: Image | null): void {
    }
}

