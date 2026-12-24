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
// package org.allbinary.game.layer.pickup
// import org.allbinary.animation.Animation
// import org.allbinary.animation.NullAnimationFactory
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.string.CommonStrings
// import org.allbinary.util.ABHashtable
// import org.allbinary.util.BasicArrayList

@global export class CountedPickedUpLayerInterfaceFactory extends PickedUpLayerInterfaceFactory implements CountedPickedUpLayerInterfaceFactoryInterface, LayerInterfaceFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.CountedPickedUpLayerInterfaceFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (CountedPickedUpLayerInterfaceFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); CountedPickedUpLayerInterfaceFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        CountedPickedUpLayerInterfaceFactory.jclinitDone = true;
        CountedPickedUpLayerInterfaceFactory.jclinit_NULL_COUNTED_PICKUP_LAYER_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_COUNTED_PICKUP_LAYER_FACTORY: CountedPickedUpLayerInterfaceFactory | null = null;
    static get NULL_COUNTED_PICKUP_LAYER_FACTORY(): CountedPickedUpLayerInterfaceFactory | null {
        CountedPickedUpLayerInterfaceFactory.jclinit();
        return CountedPickedUpLayerInterfaceFactory.jv_NULL_COUNTED_PICKUP_LAYER_FACTORY;
    }
    static set NULL_COUNTED_PICKUP_LAYER_FACTORY(value: CountedPickedUpLayerInterfaceFactory | null) {
        CountedPickedUpLayerInterfaceFactory.jclinit();
        CountedPickedUpLayerInterfaceFactory.jv_NULL_COUNTED_PICKUP_LAYER_FACTORY = value;
    }
    static jclinit_NULL_COUNTED_PICKUP_LAYER_FACTORY(): void {
        CountedPickedUpLayerInterfaceFactory.jv_NULL_COUNTED_PICKUP_LAYER_FACTORY = new CountedPickedUpLayerInterfaceFactory().jinit_CountedPickedUpLayerInterfaceFactory_3(jnp<PickedUpLayerTypeFactory | null>(PickedUpLayerTypeFactory.getInstance()).NONE, IconLayer.NULL_ICON_LAYER, jnp<NullAnimationFactory | null>(NullAnimationFactory.getFactoryInstance()).getInstance1(0));
    }
    id: i32 = 0;

    jfields_CountedPickedUpLayerInterfaceFactory(): void {
    
    }
    

    jinit_CountedPickedUpLayerInterfaceFactory_3(pickeUpLayerType: PickedUpLayerType | null, iconLayer: IconLayer | null, animationInterface: Animation | null): CountedPickedUpLayerInterfaceFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_PickedUpLayerInterfaceFactory_3(pickeUpLayerType, iconLayer, animationInterface);
        this.jfields_CountedPickedUpLayerInterfaceFactory();
        let list: BasicArrayList | null = jnp<CountedPickedUpLayerInterfaceFactoryPool | null>(CountedPickedUpLayerInterfaceFactoryPool.getInstance()).getList(); if (JThrowable.pending !== null) return this;
        { const jt = list!.size(); if (JThrowable.pending !== null) return this; this.id = jt; }; if (JThrowable.pending !== null) return this;
        list!.add(this); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    getNextInstance(hashtable: ABHashtable | null, x: i32, y: i32, z: i32): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(jnp<CommonStrings | null>(CommonStrings.getInstance()).NOT_IMPLEMENTED)); return null; }
        return null;
    }
    

    getTotal(): i32 {
        if (JThrowable.pending !== null) return 0;
        return -1;
    }
    

    getId(): i32 {
        return this.id;
    }
}

