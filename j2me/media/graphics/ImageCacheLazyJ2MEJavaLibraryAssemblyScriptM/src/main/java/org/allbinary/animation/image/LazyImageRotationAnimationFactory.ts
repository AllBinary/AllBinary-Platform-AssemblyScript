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
// import org.allbinary.animation.Animation
// import org.allbinary.animation.AnimationBehaviorFactory
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.image.ImageCacheFactory
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.media.ScaleProperties

@global export class LazyImageRotationAnimationFactory extends JObject implements AnimationInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.animation.image.LazyImageRotationAnimationFactory";
    }
    layoutIndex: i32 = 0;
    animationInterfaceFactoryInterface: BaseImageAnimationFactory | null = null;
    scaleProperties: ScaleProperties | null = null;

    jfields_LazyImageRotationAnimationFactory(): void {
    
    
    this.scaleProperties = ScaleProperties.instance;
    }
    

    jinit_LazyImageRotationAnimationFactory_3(layoutIndex: i32, associatedLazyAnimationId: i32, animationInterfaceFactoryInterface: BaseImageAnimationFactory | null): LazyImageRotationAnimationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_LazyImageRotationAnimationFactory();
        this.layoutIndex = layoutIndex;
        this.animationInterfaceFactoryInterface = animationInterfaceFactoryInterface;
        { const jo = ImageCacheFactory.getInstance(); if (JThrowable.pending !== null) return this; jnp(jo).hasAnyLazyAnimationFactories = true; }; if (JThrowable.pending !== null) return this;
        if (this.animationInterfaceFactoryInterface!.animationBehaviorFactory == AnimationBehaviorFactory.getInstance()) { if (JThrowable.pending !== null) return this;
            ForcedLogUtil.log("Using default AnimationBehaviorFactory with IndexedAnimationFactory", this); if (JThrowable.pending !== null) return this;
        } if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getInstance1(instanceId: i32): Animation | null {
        if (JThrowable.pending !== null) return null;
        if (jnp<Image | null>(this.animationInterfaceFactoryInterface!.getImage()).isReady()) { if (JThrowable.pending !== null) return null;
            this.animationInterfaceFactoryInterface!.setInitialScale(this.scaleProperties); if (JThrowable.pending !== null) return null;
            return this.animationInterfaceFactoryInterface!.getInstance1(instanceId);
        } else { if (JThrowable.pending !== null) return null;
            return new LazyImageRotationAnimation().jinit_LazyImageRotationAnimation_5(this.layoutIndex, instanceId, this.scaleProperties, this.animationInterfaceFactoryInterface, this.animationInterfaceFactoryInterface!.animationBehaviorFactory!.getOrCreateInstance());
        } if (JThrowable.pending !== null) return null;
        return null;
    }
    

    setInitialScale(scaleProperties: ScaleProperties | null): void {
        if (JThrowable.pending !== null) return;
        this.scaleProperties = scaleProperties;
    }
}

