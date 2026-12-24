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
// import org.allbinary.graphics.opengles.OpenGLLogUtil
// import org.allbinary.graphics.displayable.DisplayInfoSingleton
// import org.allbinary.opengles.GLUtil
// import org.allbinary.platform.graphics.PlatformBitmapBaseFactory
// import org.allbinary.platform.opengles.PlatformTextureBaseFactory

//This is not actually VBO impl
@global export class OpenGLESGL11VBOImage extends OpenGLESImage {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLESGL11VBOImage";
    }
    glUtil: GLUtil | null = null;
    textureVertexFloatBuffer: JFloatBuffer | null = null;
    regionRectangleFloatArray: StaticArray<f32> | null = null;
    regionRectangleVertexFloatBuffer: JFloatBuffer | null = null;
    regionTextureRectangleFloatArray: StaticArray<f32> | null = null;
    regionTextureVertexFloatBuffer: JFloatBuffer | null = null;

    jfields_OpenGLESGL11VBOImage(): void {
    this.glUtil = GLUtil.getInstance();
    this.textureVertexFloatBuffer = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 2)).order(JByteOrder.nativeOrder())).asFloatBuffer();
    this.regionRectangleFloatArray = StaticArray.fromArray<f32>([(<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0)]);
    this.regionRectangleVertexFloatBuffer = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 3)).order(JByteOrder.nativeOrder())).asFloatBuffer();
    this.regionTextureRectangleFloatArray = new StaticArray<f32>(8);
    this.regionTextureVertexFloatBuffer = jnp(jnp(JByteBuffer.allocateDirect(4 * 4 * 2)).order(JByteOrder.nativeOrder())).asFloatBuffer();
    }
    

    jinit_OpenGLESGL11VBOImage_3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): OpenGLESGL11VBOImage {
        if (JThrowable.pending !== null) return this;
        super.jinit_OpenGLESImage_3(image, bitmapFactory, textureFactory);
        this.jfields_OpenGLESGL11VBOImage();
        this.initVertices(); if (JThrowable.pending !== null) return this;
        this.regionRectangleVertexFloatBuffer!.put1(JFloatBuffer.wrap(this.regionRectangleFloatArray)); if (JThrowable.pending !== null) return this;
        this.regionTextureVertexFloatBuffer!.put1(JFloatBuffer.wrap(this.regionTextureRectangleFloatArray)); if (JThrowable.pending !== null) return this;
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
            jnp<OpenGLLogUtil | null>(OpenGLLogUtil.getInstance()).logError_2(gl10, this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 0, (<f32>(x))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 7, (<f32>(viewHeight - y))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 1, JArrays.get(this.regionRectangleFloatArray, 7) - height); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 3, (<f32>(x)) + width); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 4, JArrays.get(this.regionRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 6, (<f32>(x))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 9, JArrays.get(this.regionRectangleFloatArray, 3)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 10, JArrays.get(this.regionRectangleFloatArray, 7)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 0, x_src / (<f32>((<f32>(this.getWidth()))))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 1, (y_src + height) / (<f32>((<f32>(this.getHeight()))))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 2, (x_src + width) / (<f32>((<f32>(this.getWidth()))))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 3, JArrays.get(this.regionTextureRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 4, JArrays.get(this.regionTextureRectangleFloatArray, 0)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 5, y_src / (<f32>((<f32>(this.getHeight()))))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 6, JArrays.get(this.regionTextureRectangleFloatArray, 2)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionTextureRectangleFloatArray, 7, JArrays.get(this.regionTextureRectangleFloatArray, 5)); if (JThrowable.pending !== null) return;
        this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
        gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer); if (JThrowable.pending !== null) return;
        gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
        gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID); if (JThrowable.pending !== null) return;
        gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
        this.glUtil!.position(this.regionTextureVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
        gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.regionTextureVertexFloatBuffer); if (JThrowable.pending !== null) return;
        gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4); if (JThrowable.pending !== null) return;
        gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 0, (<f32>(x))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 7, (<f32>((jnp<DisplayInfoSingleton | null>(DisplayInfoSingleton.getInstance()).getLastHeight() - y)))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 1, JArrays.get(this.regionRectangleFloatArray, 7) - (<f32>((<f32>(this.getHeight()))))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 3, (<f32>((x + this.getWidth())))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 4, JArrays.get(this.regionRectangleFloatArray, 1)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 6, (<f32>(x))); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 9, JArrays.get(this.regionRectangleFloatArray, 3)); if (JThrowable.pending !== null) return;
        JArrays.put(this.regionRectangleFloatArray, 10, JArrays.get(this.regionRectangleFloatArray, 7)); if (JThrowable.pending !== null) return;
        this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
        gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer); if (JThrowable.pending !== null) return;
        gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
        gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID); if (JThrowable.pending !== null) return;
        gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
        this.glUtil!.position(this.textureVertexFloatBuffer, 0); if (JThrowable.pending !== null) return;
        gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.textureVertexFloatBuffer); if (JThrowable.pending !== null) return;
        gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4); if (JThrowable.pending !== null) return;
        gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY); if (JThrowable.pending !== null) return;
        gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
    }
}

