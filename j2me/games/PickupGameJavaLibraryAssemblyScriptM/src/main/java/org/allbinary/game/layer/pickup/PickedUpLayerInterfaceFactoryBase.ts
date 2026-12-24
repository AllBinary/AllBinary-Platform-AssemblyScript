/*
 * 
 * AllBinary Open License Version 1 
 * Copyright (c) 2025 AllBinary 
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
// package org.allbinary.game.layer.pickup
// import org.allbinary.animation.Animation
// import org.allbinary.layer.AllBinaryLayer

@global export class PickedUpLayerInterfaceFactoryBase extends JObject implements PickedUpLayerInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.PickedUpLayerInterfaceFactoryBase";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PickedUpLayerInterfaceFactoryBase.jclinitDone) return;
        const jsaved = JThrowable.take(); PickedUpLayerInterfaceFactoryBase.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PickedUpLayerInterfaceFactoryBase.jclinitDone = true;
        PickedUpLayerInterfaceFactoryBase.jclinit_NULL_PICKED_UP_LAYER_FACTORY_BASE(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PICKED_UP_LAYER_FACTORY_BASE: PickedUpLayerInterfaceFactoryBase | null = null;
    static get NULL_PICKED_UP_LAYER_FACTORY_BASE(): PickedUpLayerInterfaceFactoryBase | null {
        PickedUpLayerInterfaceFactoryBase.jclinit();
        return PickedUpLayerInterfaceFactoryBase.jv_NULL_PICKED_UP_LAYER_FACTORY_BASE;
    }
    static set NULL_PICKED_UP_LAYER_FACTORY_BASE(value: PickedUpLayerInterfaceFactoryBase | null) {
        PickedUpLayerInterfaceFactoryBase.jclinit();
        PickedUpLayerInterfaceFactoryBase.jv_NULL_PICKED_UP_LAYER_FACTORY_BASE = value;
    }
    static jclinit_NULL_PICKED_UP_LAYER_FACTORY_BASE(): void {
        PickedUpLayerInterfaceFactoryBase.jv_NULL_PICKED_UP_LAYER_FACTORY_BASE = new PickedUpLayerInterfaceFactoryBase().jinit_PickedUpLayerInterfaceFactoryBase_0();
    }

    jinit_PickedUpLayerInterfaceFactoryBase_0(): PickedUpLayerInterfaceFactoryBase {
        super.jinit_JObject_0();
        return this;
    }
    

    getIconLayer(): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getAnimationInterface(): Animation | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
    

    getPickedUpLayerType(): PickedUpLayerType | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JRuntimeException().jinit_JRuntimeException_0()); return null; }
        return null;
    }
}

