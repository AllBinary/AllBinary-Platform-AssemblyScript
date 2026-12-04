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
    this.textureVertexFloatBuffer = JByteBuffer.allocateDirect(4 * 4 * 2)!.order(JByteOrder.nativeOrder())!.asFloatBuffer();
    this.realOpenGLESImageDraw = changetype<OpenGLESImageDraw | null>(0) /* Java anonymous class: not converted
        this.glUtil = GLUtil.getInstance();
        this.displayInfoSingleton = DisplayInfoSingleton.getInstance();
        this.textureVertexFloatBuffer = this.textureVertexFloatBuffer;
        this.regionTextureRectangleFloatArray = new StaticArray<f32>(8);
        this.regionTextureVertexFloatBuffer = JByteBuffer.allocateDirect(4 * 4 * 2)!.order(JByteOrder.nativeOrder())!.asFloatBuffer();
        this.regionRectangleFloatArray = StaticArray.fromArray<f32>([(<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0), (<f32>0.0)]);
        this.regionRectangleVertexFloatBuffer = JByteBuffer.allocateDirect(4 * 4 * 3)!.order(JByteOrder.nativeOrder())!.asFloatBuffer();
        this.openGLESImageProperties = this.openGLESImageProperties;
        

        drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
            let imageWidth: i32 = this.getWidth();
            let imageHeight: i32 = this.getHeight();
            this.regionRectangleFloatArray![7] = (<f32>(viewHeight));
            this.regionRectangleFloatArray![1] = this.regionRectangleFloatArray![7] - height;
            this.regionRectangleFloatArray![3] = width;
            this.regionRectangleFloatArray![4] = this.regionRectangleFloatArray![1];
            this.regionRectangleFloatArray![9] = this.regionRectangleFloatArray![3];
            this.regionRectangleFloatArray![10] = this.regionRectangleFloatArray![7];
            this.regionTextureRectangleFloatArray![0] = x_src / imageWidth;
            this.regionTextureRectangleFloatArray![1] = (y_src + height) / imageHeight;
            this.regionTextureRectangleFloatArray![2] = (x_src + width) / imageWidth;
            this.regionTextureRectangleFloatArray![3] = this.regionTextureRectangleFloatArray![1];
            this.regionTextureRectangleFloatArray![4] = this.regionTextureRectangleFloatArray![0];
            this.regionTextureRectangleFloatArray![5] = y_src / imageHeight;
            this.regionTextureRectangleFloatArray![6] = this.regionTextureRectangleFloatArray![2];
            this.regionTextureRectangleFloatArray![7] = this.regionTextureRectangleFloatArray![5];
            let u_center: f32 = (this.regionTextureRectangleFloatArray![0] + this.regionTextureRectangleFloatArray![2]) / (<f32>2.0);
            let v_center: f32 = (this.regionTextureRectangleFloatArray![5] + this.regionTextureRectangleFloatArray![1]) / (<f32>2.0);
            this.glUtil!.rotateUVs(this.regionTextureRectangleFloatArray, (<f32>(-this.openGLESImageProperties!.angle)), u_center, v_center);
            gl!.glPushMatrix();
            let imageProcessor: OpenGLESImageProcessor | null = this.imageProcessor;
            this.openGLESImageTranslate!.translate(gl, this, (<f32>(x)), (<f32>(-y)));
            imageProcessor!.scale(gl, this.openGLESImageProperties!.scaleX, this.openGLESImageProperties!.scaleY);
            imageProcessor!.colorMask(gl, this.openGLESImageProperties!.redf, this.openGLESImageProperties!.greenf, this.openGLESImageProperties!.bluef, this.openGLESImageProperties!.alphaf);
            this.openGLESImageTranslate!.translate2(gl, this);
            this.regionRectangleVertexFloatBuffer!.put(this.regionRectangleFloatArray);
            this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0);
            gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer);
            gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY);
            gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D);
            gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID);
            gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY);
            this.regionTextureVertexFloatBuffer!.put(this.regionTextureRectangleFloatArray);
            this.glUtil!.position(this.regionTextureVertexFloatBuffer, 0);
            gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.regionTextureVertexFloatBuffer);
            gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4);
            gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY);
            gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY);
            gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D);
            gl!.glPopMatrix();
        }
        

        draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
            let width: i32 = this.getWidth();
            let height: i32 = this.getHeight();
            this.regionRectangleFloatArray![7] = (<f32>(this.displayInfoSingleton!.getLastHeight()));
            this.regionRectangleFloatArray![1] = this.regionRectangleFloatArray![7] - height;
            this.regionRectangleFloatArray![3] = (<f32>(width));
            this.regionRectangleFloatArray![4] = this.regionRectangleFloatArray![1];
            this.regionRectangleFloatArray![9] = this.regionRectangleFloatArray![3];
            this.regionRectangleFloatArray![10] = this.regionRectangleFloatArray![7];
            this.regionTextureRectangleFloatArray![0] = (<f32>0.0);
            this.regionTextureRectangleFloatArray![1] = (<f32>1.0);
            this.regionTextureRectangleFloatArray![2] = (<f32>1.0);
            this.regionTextureRectangleFloatArray![3] = (<f32>1.0);
            this.regionTextureRectangleFloatArray![4] = (<f32>0.0);
            this.regionTextureRectangleFloatArray![5] = (<f32>0.0);
            this.regionTextureRectangleFloatArray![6] = (<f32>1.0);
            this.regionTextureRectangleFloatArray![7] = (<f32>0.0);
            gl!.glPushMatrix();
            this.openGLESImageTranslate!.translate(gl, this, (<f32>(x)), (<f32>(-y)));
            let imageProcessor: OpenGLESImageProcessor | null = this.imageProcessor;
            imageProcessor!.scale(gl, this.openGLESImageProperties!.scaleX, this.openGLESImageProperties!.scaleY);
            imageProcessor!.colorMask(gl, this.openGLESImageProperties!.redf, this.openGLESImageProperties!.greenf, this.openGLESImageProperties!.bluef, this.openGLESImageProperties!.alphaf);
            this.openGLESImageTranslate!.translate2(gl, this);
            this.regionRectangleVertexFloatBuffer!.put(this.regionRectangleFloatArray);
            this.glUtil!.position(this.regionRectangleVertexFloatBuffer, 0);
            gl!.glVertexPointer(3, GL10_JStatics.GL_FLOAT, 0, this.regionRectangleVertexFloatBuffer);
            gl!.glEnableClientState(GL10_JStatics.GL_VERTEX_ARRAY);
            gl!.glEnable(GL10_JStatics.GL_TEXTURE_2D);
            gl!.glBindTexture(GL10_JStatics.GL_TEXTURE_2D, this.openGLESImageProperties!.textureID);
            gl!.glEnableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY);
            this.glUtil!.rotateUVs(this.regionTextureRectangleFloatArray, (<f32>(-this.openGLESImageProperties!.angle)), (<f32>0.5), (<f32>0.5));
            this.glUtil!.position(this.textureVertexFloatBuffer, 0);
            this.textureVertexFloatBuffer!.put1(this.regionTextureRectangleFloatArray);
            this.glUtil!.position(this.textureVertexFloatBuffer, 0);
            gl!.glTexCoordPointer(2, GL10_JStatics.GL_FLOAT, 0, this.textureVertexFloatBuffer);
            gl!.glDrawArrays(GL10_JStatics.GL_TRIANGLE_STRIP, 0, 4);
            gl!.glDisableClientState(GL10_JStatics.GL_VERTEX_ARRAY);
            gl!.glDisableClientState(GL10_JStatics.GL_TEXTURE_COORD_ARRAY);
            gl!.glDisable(GL10_JStatics.GL_TEXTURE_2D);
            gl!.glPopMatrix();
        } */;
    this.openGLESImageDraw = OpenGLESImageDraw.getInstance();
    }
    

    jinit_OpenGLESGL10Image_3(image: Image | null, bitmapFactory: PlatformBitmapBaseFactory | null, textureFactory: PlatformTextureBaseFactory | null): OpenGLESGL10Image {
        super.jinit_OpenGLESImage_3(image, bitmapFactory, textureFactory);
        this.jfields_OpenGLESGL10Image();
        this.initVertices(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initVertices(): void {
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
        let gl10: GL10 | null = changetype<GL10 | null>(gl);
        if (super.initTexture(gl10)) {
            this.textureFactory!.load(gl10, GL10_JStatics.GL_TEXTURE_2D, 0, this, 0, true); if (JThrowable.pending !== null) return;
            gl10!.glDisable(GL10_JStatics.GL_TEXTURE_2D); if (JThrowable.pending !== null) return;
            this.openGLESImageDraw = this.realOpenGLESImageDraw;
            OpenGLLogUtil.getInstance()!.logError_2(gl10, this); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    drawRegion(gl: GL10 | null, viewHeight: i32, x_src: f32, y_src: f32, width: f32, height: f32, x: i32, y: i32, z: i32): void {
        this.openGLESImageDraw!.drawRegion(gl, viewHeight, x_src, y_src, width, height, x, y, z); if (JThrowable.pending !== null) return;
    }
    

    draw(gl: GL10 | null, x: i32, y: i32, z: i32): void {
        this.openGLESImageDraw!.draw(gl, x, y, z); if (JThrowable.pending !== null) return;
    }
}

