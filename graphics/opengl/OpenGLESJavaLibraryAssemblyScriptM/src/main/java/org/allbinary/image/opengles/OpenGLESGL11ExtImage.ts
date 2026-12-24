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
// package org.allbinary.image.opengles
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.khronos.opengles.GL11
// import javax.microedition.khronos.opengles.GL11Ext
// import javax.microedition.lcdui.Image
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.displayable.event.DisplayChangeEvent
// import org.allbinary.graphics.opengles.OpenGLLogUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

//Many devices don't support this even though it is supposed to
@global export class OpenGLESGL11ExtImage extends OpenGLESImage {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESGL11ExtImage";
    }
    logUtil: LogUtil | null = null;
    a: i32 = 0;
    rectangle: StaticArray<i32> | null = null;

    jfields_OpenGLESGL11ExtImage(): void {
    this.logUtil = LogUtil.getInstance();
    this.a = 0;
    
    }
    

    jinit_OpenGLESGL11ExtImage_3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): OpenGLESGL11ExtImage {
        if (JThrowable.pending !== null) return this;
        super.jinit_OpenGLESImage_3(image, bitmapFactory, textureFactory);
        this.jfields_OpenGLESGL11ExtImage();
        this.onDisplayChangeEvent(jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).displayChangeEvent); if (JThrowable.pending !== null) return this;
        { const jt = StaticArray.fromArray<i32>([0, this.getHeight(), this.getWidth(), -this.getHeight()]); if (JThrowable.pending !== null) return this; this.rectangle = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    onDisplayChangeEvent(displayChangeEvent: DisplayChangeEvent | null): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, "onResize"); if (JThrowable.pending !== null) break;
            { const jt = jnn(DisplayInfoSingleton.getInstance()).getLastHeight() - this.getHeight(); if (JThrowable.pending !== null) break; this.a = jt; }; if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "onResize", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    set(gl: GL | null): void {
        if (JThrowable.pending !== null) return;
        this.onDisplayChangeEvent(jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).displayChangeEvent); if (JThrowable.pending !== null) return;
        let gl11: GL11 | null = changetype<GL11 | null>(gl);
        if (super.initTexture(gl11)) { if (JThrowable.pending !== null) return;
            this.textureFactory!.load(gl11, GL10_JStatics.GL_TEXTURE_2D, 0, this, 0, true); if (JThrowable.pending !== null) return;
            gl11!.glTexParameteriv_4(GL10_JStatics.GL_TEXTURE_2D, GL11Ext_JStatics.GL_TEXTURE_CROP_RECT_OES, this.rectangle, 0); if (JThrowable.pending !== null) return;
            gl11!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            jnp<OpenGLLogUtil | null>(OpenGLLogUtil.getInstance()).logError_2(gl11, this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
        gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID); if (JThrowable.pending !== null) return;
        let gl11Ext: GL11Ext | null = changetype<GL11Ext | null>(gl);
        gl11Ext!.glDrawTexfOES((<f32>(x)), (<f32>((this.a - y))), (<f32>(z)), (<f32>(this.getWidth())), (<f32>(this.getHeight()))); if (JThrowable.pending !== null) return;
        gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
    }
}

