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
    @lazy static jv_instance: DecalAnimationInterfaceFactory | null = null;
    @lazy static js_instance: bool = false;
    static get instance(): DecalAnimationInterfaceFactory | null {
        if (!DecalAnimationInterfaceFactory.js_instance) {
            DecalAnimationInterfaceFactory.js_instance = true;
            DecalAnimationInterfaceFactory.jv_instance = new DecalAnimationInterfaceFactory().jinit_DecalAnimationInterfaceFactory_0();
        }
        return DecalAnimationInterfaceFactory.jv_instance;
    }
    static set instance(value: DecalAnimationInterfaceFactory | null) {
        DecalAnimationInterfaceFactory.js_instance = true;
        DecalAnimationInterfaceFactory.jv_instance = value;
    }

    jinit_DecalAnimationInterfaceFactory_0(): DecalAnimationInterfaceFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    static getInstance(): DecalAnimationInterfaceFactory | null {
        return DecalAnimationInterfaceFactory.instance;
    }
    

    getAnimationFactory(basicGameResources: BasicGameResources | null, basicColor: BasicColor | null): AnimationInterfaceFactoryInterface | null {
        let animationInterfaceFactoryInterface: AnimationInterfaceFactoryInterface | null = null;
        if (basicColor == BasicColorFactory.getInstance()!.RED) {
            animationInterfaceFactoryInterface = FeaturedAnimationInterfaceFactoryInterfaceFactory.getInstance()!.get(basicGameResources!.RESOURCE); if (JThrowable.pending !== null) return null;
        } else {
            animationInterfaceFactoryInterface = NullRotationAnimationFactory.getFactoryInstance(); if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return animationInterfaceFactoryInterface;
    }
}

