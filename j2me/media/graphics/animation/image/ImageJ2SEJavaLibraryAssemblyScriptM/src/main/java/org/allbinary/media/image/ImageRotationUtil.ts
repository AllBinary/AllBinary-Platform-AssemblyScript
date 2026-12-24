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
// import java.awt.image.BufferedImage
// import javax.microedition.lcdui.Image
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.microemu.device.j2se.J2SEImmutableImage
// import org.microemu.device.j2se.J2SEMutableImage

@global export class ImageRotationUtil extends JObject {

    jclassName(): string {
        return "org.allbinary.media.image.ImageRotationUtil";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (ImageRotationUtil.jclinitDone) return;
        const jsaved = JThrowable.take(); ImageRotationUtil.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        ImageRotationUtil.jclinitDone = true;
        ImageRotationUtil.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: ImageRotationUtil | null = null;
    static get instance(): ImageRotationUtil | null {
        ImageRotationUtil.jclinit();
        return ImageRotationUtil.jv_instance;
    }
    static set instance(value: ImageRotationUtil | null) {
        ImageRotationUtil.jclinit();
        ImageRotationUtil.jv_instance = value;
    }
    static jclinit_instance(): void {
        ImageRotationUtil.jv_instance = new ImageRotationUtil().jinit_ImageRotationUtil_0();
    }
    imageJ2SERotationUtil: ImageJ2SERotationUtil | null = null;

    jfields_ImageRotationUtil(): void {
    this.imageJ2SERotationUtil = ImageJ2SERotationUtil.getInstance();
    }
    

    static getInstance(): ImageRotationUtil | null {
        return ImageRotationUtil.instance;
    }
    

    jinit_ImageRotationUtil_0(): ImageRotationUtil {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_ImageRotationUtil();
        return this;
    }
    

    rotateImage(originalImage: Image | null, image: Image | null, totalAngle: i32): void {
        if (JThrowable.pending !== null) return;
        if (image!.isMutable()) { if (JThrowable.pending !== null) return;
            let j2seImage: J2SEMutableImage | null = changetype<J2SEMutableImage | null>(image);
            let newBufferedImage: BufferedImage | null = changetype<BufferedImage | null>(j2seImage!.getImage()); if (JThrowable.pending !== null) return;
            let originalAwtImage: Image | null = null;
            if (originalImage!.isMutable()) { if (JThrowable.pending !== null) return;
                let originalJ2SEImage: J2SEMutableImage | null = changetype<J2SEMutableImage | null>(originalImage);
                { const jt = changetype<Image | null>(originalJ2SEImage!.getImage()); if (JThrowable.pending !== null) return; originalAwtImage = jt; }; if (JThrowable.pending !== null) return;
            } else { if (JThrowable.pending !== null) return;
                let originalJ2SEImage: J2SEImmutableImage | null = changetype<J2SEImmutableImage | null>(originalImage);
                { const jt = changetype<Image | null>(originalJ2SEImage!.getImage()); if (JThrowable.pending !== null) return; originalAwtImage = jt; }; if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
            this.imageJ2SERotationUtil!.rotateImage(originalAwtImage, newBufferedImage, totalAngle); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            PreLogUtil.putOE("Not Mutable", this, "getRotatedImage", new JException().jinit_JException_0()); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    createRotatedImage(originalImage: Image | null, rotationInDegrees: i32): Image | null {
        if (JThrowable.pending !== null) return null;
        let image: Image | null = jnp<ImageCreationUtil | null>(ImageCreationUtil.getInstance()).createImageWH(originalImage!.getWidth(), originalImage!.getHeight()); if (JThrowable.pending !== null) return null;
        if (image!.isMutable()) { if (JThrowable.pending !== null) return null;
            let originalAwtImage: Image | null = null;
            if (originalImage!.isMutable()) { if (JThrowable.pending !== null) return null;
                let originalJ2SEImage: J2SEMutableImage | null = changetype<J2SEMutableImage | null>(originalImage);
                { const jt = changetype<Image | null>(originalJ2SEImage!.getImage()); if (JThrowable.pending !== null) return null; originalAwtImage = jt; }; if (JThrowable.pending !== null) return null;
            } else { if (JThrowable.pending !== null) return null;
                let originalJ2SEImage: J2SEImmutableImage | null = changetype<J2SEImmutableImage | null>(originalImage);
                { const jt = changetype<Image | null>(originalJ2SEImage!.getImage()); if (JThrowable.pending !== null) return null; originalAwtImage = jt; }; if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
            let j2seImage: J2SEMutableImage | null = changetype<J2SEMutableImage | null>(image);
            let newBufferedImage: BufferedImage | null = changetype<BufferedImage | null>(j2seImage!.getImage()); if (JThrowable.pending !== null) return null;
            let bufferedImage: BufferedImage | null = this.imageJ2SERotationUtil!.createRotatedImage(originalAwtImage, newBufferedImage, rotationInDegrees); if (JThrowable.pending !== null) return null;
            return image;
        } else { if (JThrowable.pending !== null) return null;
            { JThrowable.raise(new JException().jinit_JException_1("Not Mutable")); return null; }
        } if (JThrowable.pending !== null) return null;
        return null;
    }
}

