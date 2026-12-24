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
// import java.io.InputStream
// import javax.microedition.khronos.opengles.GL10
// import javax.microedition.lcdui.Image
// import javax.microedition.lcdui.NullImage
// import org.allbinary.device.NullGL10
// import org.allbinary.graphics.opengles.renderer.AllBinaryRendererBase3
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.image.ImageCache
// import org.allbinary.image.ImageCacheFactory
// import org.allbinary.image.PreResourceImageUtil
// import org.allbinary.thread.SynchObject

//ImageCacheOpenGLESJavaLibrary
@global export class OpenGLImageCache extends ImageCache {

    jclassName(): string {
        return "org.allbinary.image.opengles.OpenGLImageCache";
    }
    imageCache: ImageCache | null = null;
    preResourceImageUtil: PreResourceImageUtil | null = null;
    gl: GL10 | null = null;
    lock_OpenGLImageCache: SynchObject | null = null;
    list: BasicArrayList | null = null;
    renderer: AllBinaryRendererBase3 | null = null;

    jfields_OpenGLImageCache(): void {
    this.imageCache = ImageCacheFactory.getInstance();
    this.preResourceImageUtil = PreResourceImageUtil.getInstance();
    this.gl = NullGL10.NULL_GL10;
    this.lock_OpenGLImageCache = new SynchObject().jinit_SynchObject_0();
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.renderer = new AllBinaryRendererBase3().jinit_AllBinaryRendererBase3_0();
    }
    

    jinit_OpenGLImageCache_0(): OpenGLImageCache {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageCache_0();
        this.jfields_OpenGLImageCache();
        return this;
    }
    

    addListener(renderer: Object | null): void {
        if (JThrowable.pending !== null) return;
        this.renderer = changetype<AllBinaryRendererBase3 | null>(renderer);
    }
    

    update(gl: GL10 | null): void {
        if (JThrowable.pending !== null) return;
        this.gl = gl;
        {
            for (let index: i32 = this.list!.size() - 1; (index >= 0) && JThrowable.pending === null; index--) {
                let openGLESImage: OpenGLESImage | null = (changetype<OpenGLESImage | null>(JArrays.get(this.list!.objectArray, index))); if (JThrowable.pending !== null) return;
                if (openGLESImage != OpenGLESImage.NULL_OPENGL_IMAGE) {
                    openGLESImage!.set(gl); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        }
    }
    

    createImage(caller: string | null, width: i32, height: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        let textureSize: i32 = width;
        if (height > width) {
            textureSize = height;
        }
        while (((textureSize % 4) != 0) && JThrowable.pending === null) {
            textureSize++;
        } if (JThrowable.pending !== null) return null;
        width = textureSize;
        height = textureSize;
        let image2: Image | null = this.imageCache!.get(caller, width, height); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.preResourceImageUtil!.encapsulate(image2); if (JThrowable.pending !== null) return null;
        {
            if (image != NullImage.NULL_IMAGE) {
                this.list!.add(image); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        }
        return image;
    }
    

    createImageFromInputStream(key: Object | null, inputStream: JInputStream | null): Image | null {
        if (JThrowable.pending !== null) return null;
        let cachedImage: Image | null = this.imageCache!.getWithKey(key); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.preResourceImageUtil!.encapsulate(cachedImage); if (JThrowable.pending !== null) return null;
        {
            if (image != NullImage.NULL_IMAGE) {
                this.list!.add(image); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        }
        return image;
    }
    

    getGlP(): GL10 | null {
        return this.gl;
    }
    

    init(image: Image | null): void {
        if (JThrowable.pending !== null) return;
        do {
            {
                if (jnn(this.list).contains(image)) { if (JThrowable.pending !== null) break;
                    { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); break; }
                } if (JThrowable.pending !== null) break;
                jnn(this.list).add(image); if (JThrowable.pending !== null) break;
            }
            jnn(this.renderer).add(image); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.INIT, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
}

