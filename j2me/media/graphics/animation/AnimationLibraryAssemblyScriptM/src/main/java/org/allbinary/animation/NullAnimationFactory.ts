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
// import javax.microedition.lcdui.Graphics
// import org.allbinary.media.ScaleProperties

@global export class NullAnimationFactory extends JObject implements AnimationInterfaceFactoryInterface, ProceduralAnimationInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.animation.NullAnimationFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (NullAnimationFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); NullAnimationFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        NullAnimationFactory.jclinitDone = true;
        NullAnimationFactory.jclinit_NULL_NOT_FOR_USE_ANIMATION_FACTORY(); if (JThrowable.pending !== null) return;
        NullAnimationFactory.jclinit_NULL_ANIMATION_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_NOT_FOR_USE_ANIMATION_FACTORY: NullAnimationFactory | null = null;
    static get NULL_NOT_FOR_USE_ANIMATION_FACTORY(): NullAnimationFactory | null {
        NullAnimationFactory.jclinit();
        return NullAnimationFactory.jv_NULL_NOT_FOR_USE_ANIMATION_FACTORY;
    }
    static set NULL_NOT_FOR_USE_ANIMATION_FACTORY(value: NullAnimationFactory | null) {
        NullAnimationFactory.jclinit();
        NullAnimationFactory.jv_NULL_NOT_FOR_USE_ANIMATION_FACTORY = value;
    }
    static jclinit_NULL_NOT_FOR_USE_ANIMATION_FACTORY(): void {
        NullAnimationFactory.jv_NULL_NOT_FOR_USE_ANIMATION_FACTORY = new NullAnimationFactory().jinit_NullAnimationFactory_0();
    }
    @lazy static jv_NULL_ANIMATION_FACTORY: NullAnimationFactory | null = null;
    static get NULL_ANIMATION_FACTORY(): NullAnimationFactory | null {
        NullAnimationFactory.jclinit();
        return NullAnimationFactory.jv_NULL_ANIMATION_FACTORY;
    }
    static set NULL_ANIMATION_FACTORY(value: NullAnimationFactory | null) {
        NullAnimationFactory.jclinit();
        NullAnimationFactory.jv_NULL_ANIMATION_FACTORY = value;
    }
    static jclinit_NULL_ANIMATION_FACTORY(): void {
        NullAnimationFactory.jv_NULL_ANIMATION_FACTORY = new NullAnimationFactory().jinit_NullAnimationFactory_0();
    }
    NULL_ANIMATION: Animation | null = null;
    EMPTY_ARRAY: StaticArray<Animation | null> | null = null;

    jfields_NullAnimationFactory(): void {
    this.NULL_ANIMATION = new NullAnimationFactory_Anon_NULL_ANIMATION_1().jinit_NullAnimationFactory_Anon_NULL_ANIMATION_1_0();
    this.EMPTY_ARRAY = new StaticArray<Animation | null>(0);
    }
    

    jinit_NullAnimationFactory_0(): NullAnimationFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_NullAnimationFactory();
        return this;
    }
    

    static getFactoryInstance(): NullAnimationFactory | null {
        return NullAnimationFactory.NULL_ANIMATION_FACTORY;
    }
    

    getInstance1(instanceId: i32): Animation | null {
        return this.NULL_ANIMATION;
    }
    

    getInstanceAnimation(animationInterface: Animation | null): Animation | null {
        return this.NULL_ANIMATION;
    }
    

    setInitialScale(scaleProperties: ScaleProperties | null): void {
    }
}

@global export class NullAnimationFactory_Anon_NULL_ANIMATION_1 extends Animation {

    jclassName(): string {
        return "org.allbinary.animation.NullAnimationFactory_Anon_NULL_ANIMATION_1";
    }
        

        jinit_NullAnimationFactory_Anon_NULL_ANIMATION_1_0(): NullAnimationFactory_Anon_NULL_ANIMATION_1 {
            if (JThrowable.pending !== null) return this;
            super.jinit_Animation_0();
            return this;
        }
        

        paintXY(graphics: Graphics | null, x: i32, y: i32): void {
        }
}

