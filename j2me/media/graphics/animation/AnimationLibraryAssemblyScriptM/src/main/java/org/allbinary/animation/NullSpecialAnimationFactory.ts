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
// package org.allbinary.animation
// import org.allbinary.animation.special.SpecialAnimation
// import org.allbinary.media.ScaleProperties

@global export class NullSpecialAnimationFactory extends JObject implements AnimationInterfaceFactoryInterface, ProceduralAnimationInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.animation.NullSpecialAnimationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullSpecialAnimationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullSpecialAnimationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullSpecialAnimationFactory.jclinitDone = true;
        NullSpecialAnimationFactory.jclinit_NULL_SPECIAL_ANIMATION_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_SPECIAL_ANIMATION_FACTORY: NullSpecialAnimationFactory | null = null;
    static get NULL_SPECIAL_ANIMATION_FACTORY(): NullSpecialAnimationFactory | null {
        NullSpecialAnimationFactory.jclinit();
        return NullSpecialAnimationFactory.jv_NULL_SPECIAL_ANIMATION_FACTORY;
    }
    static set NULL_SPECIAL_ANIMATION_FACTORY(value: NullSpecialAnimationFactory | null) {
        NullSpecialAnimationFactory.jclinit();
        NullSpecialAnimationFactory.jv_NULL_SPECIAL_ANIMATION_FACTORY = value;
    }
    static jclinit_NULL_SPECIAL_ANIMATION_FACTORY(): void {
        NullSpecialAnimationFactory.jv_NULL_SPECIAL_ANIMATION_FACTORY = new NullSpecialAnimationFactory().jinit_NullSpecialAnimationFactory_0();
    }
    

    jinit_NullSpecialAnimationFactory_0(): NullSpecialAnimationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        return this;
    }
    

    static getFactoryInstance(): NullSpecialAnimationFactory | null {
        return NullSpecialAnimationFactory.NULL_SPECIAL_ANIMATION_FACTORY;
    }
    

    getInstance1(instanceId: i32): Animation | null {
        if (JThrowable.pending !== null) return null;
        return SpecialAnimation.getInstance();
    }
    

    getInstanceAnimation(animationInterface: Animation | null): Animation | null {
        if (JThrowable.pending !== null) return null;
        return SpecialAnimation.getInstance();
    }
    

    setInitialScale(scaleProperties: ScaleProperties | null): void {
    }
}

