/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2006 AllBinary 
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
// package org.allbinary.game.layer.unit
// import org.allbinary.game.layer.resources.BasicGameResources
// import org.allbinary.animation.AnimationInterfaceFactoryInterface
// import org.allbinary.animation.FeaturedAnimationInterfaceFactoryInterfaceFactory
// import org.allbinary.animation.NullRotationAnimationFactory
// import org.allbinary.graphics.color.BasicColor
// import org.allbinary.graphics.color.BasicColorFactory

@global export class DecalAnimationInterfaceFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.unit.DecalAnimationInterfaceFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (DecalAnimationInterfaceFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); DecalAnimationInterfaceFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        DecalAnimationInterfaceFactory.jclinitDone = true;
        DecalAnimationInterfaceFactory.jclinit_instance(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_instance: DecalAnimationInterfaceFactory | null = null;
    static get instance(): DecalAnimationInterfaceFactory | null {
        DecalAnimationInterfaceFactory.jclinit();
        return DecalAnimationInterfaceFactory.jv_instance;
    }
    static set instance(value: DecalAnimationInterfaceFactory | null) {
        DecalAnimationInterfaceFactory.jclinit();
        DecalAnimationInterfaceFactory.jv_instance = value;
    }
    static jclinit_instance(): void {
        DecalAnimationInterfaceFactory.jv_instance = new DecalAnimationInterfaceFactory().jinit_DecalAnimationInterfaceFactory_0();
    }

    jinit_DecalAnimationInterfaceFactory_0(): DecalAnimationInterfaceFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DecalAnimationInterfaceFactory | null {
        return DecalAnimationInterfaceFactory.instance;
    }
    

    getAnimationFactory(basicGameResources: BasicGameResources | null, basicColor: BasicColor | null): AnimationInterfaceFactoryInterface | null {
        if (JThrowable.pending !== null) return null;
        let animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = null;
        if (basicColor == jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED) { if (JThrowable.pending !== null) return null;
            { const jt = jnp<FeaturedAnimationInterfaceFactoryInterfaceFactory | null>(FeaturedAnimationInterfaceFactoryInterfaceFactory.getInstance()).get(basicGameResources!.RESOURCE); if (JThrowable.pending !== null) return null; animationInterfaceFactoryInterface = changetype<AnimationInterfaceFactoryInterface | null>(jt); }; if (JThrowable.pending !== null) return null;
        } else { if (JThrowable.pending !== null) return null;
            { const jt = NullRotationAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null; animationInterfaceFactoryInterface = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return animationInterfaceFactoryInterface;
    }
}

