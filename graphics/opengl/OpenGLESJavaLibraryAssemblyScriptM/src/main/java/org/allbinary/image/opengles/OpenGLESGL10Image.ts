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
// import java.nio.ByteBuffer
// import java.nio.ByteOrder
// import java.nio.FloatBuffer
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.graphics.opengles.OpenGLLogUtil
// import org.allbinary.opengles.GLUtil
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

@global export class OpenGLESGL10Image extends OpenGLESImage {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESGL10Image";
    }
    textureVertexFloatBuffer: JFloatBuffer | null = null;
    realOpenGLESImageDraw: OpenGLESImageDraw | null = null;
    openGLESImageDraw: OpenGLESImageDraw | null = null;

    jfields_OpenGLESGL10Image(): void {
    this.textureVertexFloatBuffer = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 2)).order(JByteOrder.nativeOrder())).asFloatBuffer();
    this.realOpenGLESImageDraw = new OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1().jinit_OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1_1(this);
    this.openGLESImageDraw = OpenGLESImageDraw.getInstance();
    }
    

    jinit_OpenGLESGL10Image_3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): OpenGLESGL10Image {
        if (JThrowable.pending !== null) return this;
        super.jinit_OpenGLESImage_3(image, bitmapFactory, textureFactory);
        this.jfields_OpenGLESGL10Image();
        this.initVertices(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initVertices(): void {
        if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>0.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>1.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>1.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>1.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>0.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>0.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>1.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.put1((<f32>0.0)); if (JThrowable.pending !== null) return;
        this.textureVertexFloatBuffer!.rewind(); if (JThrowable.pending !== null) return;
    }
    

    set(gl: GL | null): void {
        if (JThrowable.pending !== null) return;
        let gl10: GL10 | null = changetype<GL10 | null>(gl);
        if (super.initTexture(gl10)) { if (JThrowable.pending !== null) return;
            this.textureFactory!.load(gl10, GL10_JStatics.GL_TEXTURE_2D, 0, this, 0, true); if (JThrowable.pending !== null) return;
            gl10!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            this.openGLESImageDraw = this.realOpenGLESImageDraw;
            jnp<OpenGLLogUtil | null>(OpenGLLogUtil.getInstance()).logError_2(gl10, this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        this.openGLESImageDraw!.drawRegion(gl, viewHeight, x_src, y_src, width, height, x, y, z); if (JThrowable.pending !== null) return;
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        this.openGLESImageDraw!.draw(gl, x, y, z); if (JThrowable.pending !== null) return;
    }
}

@global export class OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1 extends OpenGLESImageDraw {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1";
    }
    jouter: OpenGLESGL10Image | null = null;
    glUtil: GLUtil | null = null;
    displayInfoSingleton: DisplayInfoSingleton | null = null;
    textureVertexFloatBuffer: JFloatBuffer | null = null;
    regionTextureRectangleFloatArray: StaticArray<f32> | null = null;
    regionTextureVertexFloatBuffer: JFloatBuffer | null = null;
    regionRectangleFloatArray: StaticArray<f32> | null = null;
    regionRectangleVertexFloatBuffer: JFloatBuffer | null = null;
    openGLESImageProperties: OpenGLESImageProperties | null = null;

    jfields_OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1(): void {
        
        
        
        
        
        
        
        
        
    }
        

        jinit_OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1_1(jouter: OpenGLESGL10Image | null): OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_OpenGLESImageDraw_0();
            this.jfields_OpenGLESGL10Image_Anon_realOpenGLESImageDraw_1();
            this.jouter = jouter;
            { const jt = GLUtil.getInstance(); if (JThrowable.pending !== null) return this; this.glUtil = jt; }; if (JThrowable.pending !== null) return this;
            { const jt = DisplayInfoSingleton.getInstance(); if (JThrowable.pending !== null) return this; this.displayInfoSingleton = jt; }; if (JThrowable.pending !== null) return this;
            this.textureVertexFloatBuffer = jouter!.textureVertexFloatBuffer;
            this.regionTextureRectangleFloatArray = new StaticArray<f32>(8);
            { const jt = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 2)).order(JByteOrder.nativeOrder())).asFloatBuffer(); if (JThrowable.pending !== null) return this; this.regionTextureVertexFloatBuffer = jt; }; if (JThrowable.pending !== null) return this;
            this.regionRectangleFloatArray = StaticArray.fromArray<f32>([(<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0)]);
            { const jt = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 3)).order(JByteOrder.nativeOrder())).asFloatBuffer(); if (JThrowable.pending !== null) return this; this.regionRectangleVertexFloatBuffer = jt; }; if (JThrowable.pending !== null) return this;
            this.openGLESImageProperties = jouter!.openGLESImageProperties;
            return this;
        }
        

        drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
            if (JThrowable.pending !== null) return;
            let imageWidth: i32 = this.jouter!.getWidth(); if (JThrowable.pending !== null) return;
            let imageHeight: i32 = this.jouter!.getHeight(); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 7, (<f32>(viewHeight))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 1, JArrays.get(this.regionRectangleFloatArray, 7) - height); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 3, width); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 4, JArrays.get(this.regionRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 9, JArrays.get(this.regionRectangleFloatArray, 3)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 10, JArrays.get(this.regionRectangleFloatArray, 7)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 0, x_src / (<f32>(imageWidth))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 1, (y_src + height) / (<f32>(imageHeight))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 2, (x_src + width) / (<f32>(imageWidth))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 3, JArrays.get(this.regionTextureRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 4, JArrays.get(this.regionTextureRectangleFloatArray, 0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 5, y_src / (<f32>(imageHeight))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 6, JArrays.get(this.regionTextureRectangleFloatArray, 2)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 7, JArrays.get(this.regionTextureRectangleFloatArray, 5)); if (JThrowable.pending !== null) return;
            let u_center: f32 = (JArrays.get(this.regionTextureRectangleFloatArray, 0) + JArrays.get(this.regionTextureRectangleFloatArray, 2)) / (<f32>2.0); if (JThrowable.pending !== null) return;
            let v_center: f32 = (JArrays.get(this.regionTextureRectangleFloatArray, 5) + JArrays.get(this.regionTextureRectangleFloatArray, 1)) / (<f32>2.0); if (JThrowable.pending !== null) return;
            this.glUtil!.rotateUVs(this.regionTextureRectangleFloatArray, (<f32>(-this.openGLESImageProperties!.angle)), u_center, v_center); if (JThrowable.pending !== null) return;
            gl!.glPushMatrix(); if (JThrowable.pending !== null) return;
            let imageProcessor: OpenGLESImageProcessor | null = this.jouter!.imageProcessor;
            this.jouter!.openGLESImageTranslate!.translate(gl, this.jouter, (<f32>(x)), (<f32>(-y))); if (JThrowable.pending !== null) return;
            imageProcessor!.scale(gl, this.openGLESImageProperties!.scaleX, this.openGLESImageProperties!.scaleY); if (JThrowable.pending !== null) return;
            imageProcessor!.colorMask(gl, this.openGLESImageProperties!.redf, this.openGLESImageProperties!.greenf, this.openGLESImageProperties!.bluef, this.openGLESImageProperties!.alphaf); if (JThrowable.pending !== null) return;
            this.jouter!.openGLESImageTranslate!.translate2(gl, this.jouter); if (JThrowable.pending !== null) return;
            this.regionRectangleVertexFloatBuffer!.put1(this.regionRectangleFloatArray); if (JThrowable.pending !== null) return;
            this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
            gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer); if (JThrowable.pending !== null) return;
            gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID); if (JThrowable.pending !== null) return;
            gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
            this.regionTextureVertexFloatBuffer!.put1(this.regionTextureRectangleFloatArray); if (JThrowable.pending !== null) return;
            this.glUtil!.position(this.regionTextureVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
            gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.regionTextureVertexFloatBuffer); if (JThrowable.pending !== null) return;
            gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4); if (JThrowable.pending !== null) return;
            gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            gl!.glPopMatrix(); if (JThrowable.pending !== null) return;
        }
        

        draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
            if (JThrowable.pending !== null) return;
            let width: i32 = this.jouter!.getWidth(); if (JThrowable.pending !== null) return;
            let height: i32 = this.jouter!.getHeight(); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 7, (<f32>(this.displayInfoSingleton!.getLastHeight()))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 1, JArrays.get(this.regionRectangleFloatArray, 7) - (<f32>(height))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 3, (<f32>(width))); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 4, JArrays.get(this.regionRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 9, JArrays.get(this.regionRectangleFloatArray, 3)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionRectangleFloatArray, 10, JArrays.get(this.regionRectangleFloatArray, 7)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 0, (<f32>0.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 1, (<f32>1.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 2, (<f32>1.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 3, (<f32>1.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 4, (<f32>0.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 5, (<f32>0.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 6, (<f32>1.0)); if (JThrowable.pending !== null) return;
            JArrays.put(this.regionTextureRectangleFloatArray, 7, (<f32>0.0)); if (JThrowable.pending !== null) return;
            gl!.glPushMatrix(); if (JThrowable.pending !== null) return;
            this.jouter!.openGLESImageTranslate!.translate(gl, this.jouter, (<f32>(x)), (<f32>(-y))); if (JThrowable.pending !== null) return;
            let imageProcessor: OpenGLESImageProcessor | null = this.jouter!.imageProcessor;
            imageProcessor!.scale(gl, this.openGLESImageProperties!.scaleX, this.openGLESImageProperties!.scaleY); if (JThrowable.pending !== null) return;
            imageProcessor!.colorMask(gl, this.openGLESImageProperties!.redf, this.openGLESImageProperties!.greenf, this.openGLESImageProperties!.bluef, this.openGLESImageProperties!.alphaf); if (JThrowable.pending !== null) return;
            this.jouter!.openGLESImageTranslate!.translate2(gl, this.jouter); if (JThrowable.pending !== null) return;
            this.regionRectangleVertexFloatBuffer!.put1(this.regionRectangleFloatArray); if (JThrowable.pending !== null) return;
            this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
            gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer); if (JThrowable.pending !== null) return;
            gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID); if (JThrowable.pending !== null) return;
            gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
            this.glUtil!.rotateUVs(this.regionTextureRectangleFloatArray, (<f32>(-this.openGLESImageProperties!.angle)), (<f32>0.5), (<f32>0.5)); if (JThrowable.pending !== null) return;
            this.glUtil!.position(this.textureVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
            this.textureVertexFloatBuffer!.put1(this.regionTextureRectangleFloatArray); if (JThrowable.pending !== null) return;
            this.glUtil!.position(this.textureVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
            gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.textureVertexFloatBuffer); if (JThrowable.pending !== null) return;
            gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4); if (JThrowable.pending !== null) return;
            gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
            gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            gl!.glPopMatrix(); if (JThrowable.pending !== null) return;
        }
}

