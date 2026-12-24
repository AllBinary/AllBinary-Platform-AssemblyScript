/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2022 AllBinary 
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
// import javax.microedition.khronos.opengles.GL
// import javax.microedition.lcdui.Graphics
// import javax.microedition.lcdui.Image
// import org.allbinary.animation.AnimationBehavior
// import org.allbinary.animation.IndexedAnimation
// import org.allbinary.animation.NullRotationAnimationFactory
// import org.allbinary.animation.RotationAnimation
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.image.ImageCache
// import org.allbinary.image.ImageCacheFactory
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.math.AngleFactory
// import org.allbinary.math.AngleInfo
// import org.allbinary.string.CommonSeps
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.media.ScaleProperties
// import org.allbinary.util.CircularIndexUtil

@global export class LazyImageRotationAnimation extends RotationAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.LazyImageRotationAnimation";
    }
    @lazy static readonly SET_REAL_ANIMATION: string | null = "setRealAnimation";
    logUtil: LogUtil | null = null;
    layoutIndex: i32 = 0;
    instanceId: i32 = 0;
    animationInterfaceFactoryInterface: BaseImageAnimationFactory | null = null;
    NULL_INDEX_ANIMATION: IndexedAnimation | null = null;
    animation: IndexedAnimation | null = null;
    scaleProperties: ScaleProperties | null = null;

    jfields_LazyImageRotationAnimation(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    
    
    
    this.scaleProperties = ScaleProperties.instance;
    }
    

    jinit_LazyImageRotationAnimation_5(layoutIndex: i32, instanceId: i32, scaleProperties: ScaleProperties | null, animationInterfaceFactoryInterface: BaseImageAnimationFactory | null, animationBehavior: AnimationBehavior | null): LazyImageRotationAnimation {
        if (JThrowable.pending !== null) return this;
        super.jinit_RotationAnimation_3(AngleInfo.getInstance1(jnp<AngleFactory | null>(AngleFactory.getInstance()).QUARTER_TOTAL_ANGLE), CircularIndexUtil.createInstance(4), animationBehavior);
        this.jfields_LazyImageRotationAnimation(); if (JThrowable.pending !== null) return this;
        this.layoutIndex = layoutIndex;
        this.instanceId = instanceId;
        this.animationInterfaceFactoryInterface = animationInterfaceFactoryInterface;
        let imageCache: ImageCache | null = ImageCacheFactory.getInstance(); if (JThrowable.pending !== null) return this;
        imageCache!.add(this); if (JThrowable.pending !== null) return this;
        this.scaleProperties = scaleProperties;
        { const jt = changetype<IndexedAnimation | null>(jnp<NullRotationAnimationFactory | null>(NullRotationAnimationFactory.getFactoryInstance()).getInstance1(0)); if (JThrowable.pending !== null) return this; this.NULL_INDEX_ANIMATION = jt; }; if (JThrowable.pending !== null) return this;
        /* Java local class ActualRotationAnimation: hoisted after its class */
        { const jt = new ActualRotationAnimation().jwithOuter_ActualRotationAnimation(this).jcapture_ActualRotationAnimation(animationBehavior).jinit_ActualRotationAnimation_1(this); if (JThrowable.pending !== null) return this; this.animation = jt; }; if (JThrowable.pending !== null) return this;
        return this;
    }
    

    setRealAnimation(): void {
        if (JThrowable.pending !== null) return;
        do {
            let animation: IndexedAnimation | null = this.animation;
            jnn(this.animationInterfaceFactoryInterface).setInitialScale(this.scaleProperties); if (JThrowable.pending !== null) break;
            { const jt = changetype<IndexedAnimation | null>(jnn(this.animationInterfaceFactoryInterface).getInstance1(this.instanceId)); if (JThrowable.pending !== null) break; this.animation = jt; }; if (JThrowable.pending !== null) break;
            jnn(this.animation).setState(animation); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, LazyImageRotationAnimation.SET_REAL_ANIMATION, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    setScale(scaleX: f32, scaleY: f32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setScale(scaleX, scaleY); if (JThrowable.pending !== null) return;
    }
    

    getAnimationBehavior(): AnimationBehavior | null {
        if (JThrowable.pending !== null) return null;
        return this.animation!.getAnimationBehavior();
    }
    

    set(gl: GL | null): void {
        if (JThrowable.pending !== null) return;
        this.animation!.set(gl); if (JThrowable.pending !== null) return;
    }
    

    setAlpha(alpha: i32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setAlpha(alpha); if (JThrowable.pending !== null) return;
    }
    

    setDx(dx: i32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setDx(dx); if (JThrowable.pending !== null) return;
    }
    

    setDy(dy: i32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setDy(dy); if (JThrowable.pending !== null) return;
    }
    

    setMaxScale(maxScaleX: f32, maxScaleY: f32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setMaxScale(maxScaleX, maxScaleY); if (JThrowable.pending !== null) return;
    }
    

    nextRotation(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.nextRotation(); if (JThrowable.pending !== null) return;
    }
    

    previousRotation(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.previousRotation(); if (JThrowable.pending !== null) return;
    }
    

    nextRotationX(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.nextRotationX(); if (JThrowable.pending !== null) return;
    }
    

    previousRotationX(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.previousRotationX(); if (JThrowable.pending !== null) return;
    }
    

    nextRotationZ(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.nextRotationZ(); if (JThrowable.pending !== null) return;
    }
    

    previousRotationZ(): void {
        if (JThrowable.pending !== null) return;
        let rotationAnimation: RotationAnimation | null = (changetype<RotationAnimation | null>(this.animation));
        rotationAnimation!.previousRotationZ(); if (JThrowable.pending !== null) return;
    }
    

    changeBasicColor(basicColor: BasicColor | null): void {
        if (JThrowable.pending !== null) return;
        this.animation!.changeBasicColor(basicColor); if (JThrowable.pending !== null) return;
    }
    

    getBasicColorP(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return this.animation!.getBasicColorP();
    }
    

    getChangeBasicColor(): BasicColor | null {
        if (JThrowable.pending !== null) return null;
        return this.animation!.getChangeBasicColor();
    }
    

    getChangeColor(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getChangeColor();
    }
    

    getColor(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getColor();
    }
    

    getDx(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getDx();
    }
    

    getDy(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getDy();
    }
    

    isThreed(): bool {
        if (JThrowable.pending !== null) return false;
        return this.animation!.isThreed();
    }
    

    nextFrame(): void {
        if (JThrowable.pending !== null) return;
        this.animation!.nextFrame(); if (JThrowable.pending !== null) return;
    }
    

    reset(): void {
        if (JThrowable.pending !== null) return;
        this.animation!.reset(); if (JThrowable.pending !== null) return;
    }
    

    setFrame(index: i32): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setFrame(index); if (JThrowable.pending !== null) return;
    }
    

    getFrame(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getFrame();
    }
    

    getAnimationSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getAnimationSize();
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getSize();
    }
    

    previousFrame(): void {
        if (JThrowable.pending !== null) return;
        this.animation!.previousFrame(); if (JThrowable.pending !== null) return;
    }
    

    isLastFrame(): bool {
        if (JThrowable.pending !== null) return false;
        return this.animation!.isLastFrame();
    }
    

    setSequence(sequence: StaticArray<i32> | null): void {
        if (JThrowable.pending !== null) return;
        this.animation!.setSequence(sequence); if (JThrowable.pending !== null) return;
    }
    

    getSequence(): StaticArray<i32> | null {
        if (JThrowable.pending !== null) return null;
        return this.animation!.getSequence();
    }
    

    getWidth(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.animation!.getWidth();
    }
    

    paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.animation).paintXY(graphics, x, y); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    paintThreedXYZ(graphics: Graphics | null, x: i32, y: i32, z: i32): void {
        if (JThrowable.pending !== null) return;
        do {
            jnn(this.animation).paintThreedXYZ(graphics, x, y, z); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    toString(): string | null {
        if (JThrowable.pending !== null) return null;
        let commonSeps: CommonSeps | null = CommonSeps.getInstance(); if (JThrowable.pending !== null) return null;
        let image: Image | null = this.animationInterfaceFactoryInterface!.getImage(); if (JThrowable.pending !== null) return null;
        return JObject.jtoString(jnp(jnp(jnp(jnp(jnp(jnp(new StringMaker().jinit_StringMaker_0()!.append(super.toString())).append(commonSeps!.SPACE)).append(image!.getName())).append(commonSeps!.SPACE)).appendint((<i32>(image!.getWidth())))).append(commonSeps!.SPACE)).appendint(image!.getHeight()));
    }
}

@global export class ActualRotationAnimation extends RotationAnimation {

    jclassName(): string {
        return "org.allbinary.animation.image.ActualRotationAnimation";
    }
    jouter_ActualRotationAnimation: LazyImageRotationAnimation | null = null;
    jwithOuter_ActualRotationAnimation(outer: LazyImageRotationAnimation | null): ActualRotationAnimation {
        this.jouter_ActualRotationAnimation = outer;
        return this;
    }
    jlocal_animationBehavior: AnimationBehavior | null = null;
    jcapture_ActualRotationAnimation(animationBehavior: AnimationBehavior | null): ActualRotationAnimation {
        this.jlocal_animationBehavior = animationBehavior;
        return this;
    }
    lazyImageRotationAnimation: LazyImageRotationAnimation | null = null;
    index: i32 = 0;

    jfields_ActualRotationAnimation(): void {
            
            this.index = 0;
    }
            

            jinit_ActualRotationAnimation_1(lazyImageRotationAnimation: LazyImageRotationAnimation | null): ActualRotationAnimation {
                if (JThrowable.pending !== null) return this;
                super.jinit_RotationAnimation_3(AngleInfo.getInstance1(jnp<AngleFactory | null>(AngleFactory.getInstance()).QUARTER_TOTAL_ANGLE), CircularIndexUtil.createInstance(4), this.jlocal_animationBehavior);
                this.jfields_ActualRotationAnimation(); if (JThrowable.pending !== null) return this;
                this.lazyImageRotationAnimation = lazyImageRotationAnimation;
                return this;
            }
            

            setFrame(index: i32): void {
                if (JThrowable.pending !== null) return;
                this.index = index;
            }
            

            getFrame(): i32 {
                return this.index;
            }
            

            paintXY(graphics: Graphics | null, x: i32, y: i32): void {
                if (JThrowable.pending !== null) return;
                do {
                    jnn(ImageCacheFactory.getInstance()).insertFirst(this.jouter_ActualRotationAnimation!); if (JThrowable.pending !== null) break;
                    { const jo = this.lazyImageRotationAnimation; const jt = jnn(this.lazyImageRotationAnimation).NULL_INDEX_ANIMATION; if (JThrowable.pending !== null) break; jnn(jo).animation = jt; }; if (JThrowable.pending !== null) break;
                } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                    let e: JException | null = changetype<JException | null>(JThrowable.take());
                    let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
                    logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            }
            

            paintThreedXYZ(graphics: Graphics | null, x: i32, y: i32, z: i32): void {
                if (JThrowable.pending !== null) return;
                do {
                    jnn(ImageCacheFactory.getInstance()).insertFirst(this.jouter_ActualRotationAnimation!); if (JThrowable.pending !== null) break;
                    { const jo = this.lazyImageRotationAnimation; const jt = jnn(this.lazyImageRotationAnimation).NULL_INDEX_ANIMATION; if (JThrowable.pending !== null) break; jnn(jo).animation = jt; }; if (JThrowable.pending !== null) break;
                } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
                    let e: JException | null = changetype<JException | null>(JThrowable.take());
                    let logUtil: LogUtil | null = LogUtil.getInstance(); if (JThrowable.pending !== null) return;
                    logUtil!.put(this.commonStrings!.EXCEPTION, this, this.commonStrings!.PROCESS, e); if (JThrowable.pending !== null) return;
                } if (JThrowable.pending !== null) return;
            }
}

