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
// package org.allbinary.animation.image
// import javax.microedition.lcdui.Image
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.math.AngleInfo

@global export class ImageArrayRotationAnimation extends ImageArrayBaseRotationAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.ImageArrayRotationAnimation";
    }
    expectedTotalFrames: i32 = 0;

    jfields_ImageArrayRotationAnimation(): void {
    this.expectedTotalFrames = 0;
    }
    

    static createAnimation(anyType: Object | null, animationBehavior: AnimationBehavior | null): ImageArrayRotationAnimation | null {
        if (JThrowable.pending !== null) return null;
        let imageRotationAnimationInfo: ImageArrayRotationAnimationInfo | null = changetype<ImageArrayRotationAnimationInfo | null>(anyType);
        return new ImageArrayRotationAnimation().jinit_ImageArrayRotationAnimation_4(imageRotationAnimationInfo!.getImageArray(), imageRotationAnimationInfo!.getAngleInfoP(), imageRotationAnimationInfo!.getTotalAngle(), animationBehavior);
    }
    

    jinit_ImageArrayRotationAnimation_4(imageArray: StaticArray<Image | null> | null, angleInfo: AngleInfo | null, totalAngle: i32, animationBehavior: AnimationBehavior | null): ImageArrayRotationAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_ImageArrayBaseRotationAnimation_3(imageArray, angleInfo, animationBehavior);
        this.jfields_ImageArrayRotationAnimation();
        this.initImageArray(imageArray, angleInfo, totalAngle); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    initImageArray(imageArray: StaticArray<Image | null> | null, angleInfo: AngleInfo | null, totalAngle: i32): void {
        if (JThrowable.pending !== null) return;
        { const jt = jidiv(<i32>(totalAngle), <i32>((<i32>(jnp(this.angleInfo!.getAngleIncrementInfo()).getAngleIncrement())))); if (JThrowable.pending !== null) return; this.expectedTotalFrames = jt; }; if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(0); if (JThrowable.pending !== null) return;
        if (this.expectedTotalFrames != this.getSize()) { if (JThrowable.pending !== null) return;
            { JThrowable.raise(new JException().jinit_JException_1("Wrong Number of Frames")); return; }
        } if (JThrowable.pending !== null) return;
    }
    

    setImageArray(imageArray: StaticArray<Image | null> | null): void {
        if (JThrowable.pending !== null) return;
        super.setImageArray(imageArray); if (JThrowable.pending !== null) return;
        this.angleInfo!.adjustAngle(0); if (JThrowable.pending !== null) return;
    }
}

