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
// import org.allbinary.game.health.HealthInterfaceCompositeInterface
// import org.allbinary.game.layer.CollidableCompositeLayer
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer
// import org.allbinary.game.part.CountedLayerInterfaceFactoryPart
// import org.allbinary.game.part.PartInterface
// import org.allbinary.logic.NullUtil
// import org.allbinary.logic.communication.log.LogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.string.CommonStrings

@global export class PickupBehavior extends JObject implements PickupBehaviorInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.PickupBehavior";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (PickupBehavior.jclinitDone) return;
        const jsaved = JThrowable.take(); PickupBehavior.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        PickupBehavior.jclinitDone = true;
        PickupBehavior.jclinit_NULL_PICKUP_BEHAVIOR(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_NULL_PICKUP_BEHAVIOR: Object | null = null;
    static get NULL_PICKUP_BEHAVIOR(): Object | null {
        PickupBehavior.jclinit();
        return PickupBehavior.jv_NULL_PICKUP_BEHAVIOR;
    }
    static set NULL_PICKUP_BEHAVIOR(value: Object | null) {
        PickupBehavior.jclinit();
        PickupBehavior.jv_NULL_PICKUP_BEHAVIOR = value;
    }
    static jclinit_NULL_PICKUP_BEHAVIOR(): void {
        PickupBehavior.jv_NULL_PICKUP_BEHAVIOR = jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT;
    }
    logUtil: LogUtil | null = null;
    countedIndex: i32 = 0;
    ownerLayerInterface: CollidableCompositeLayer | null = null;

    jfields_PickupBehavior(): void {
    this.logUtil = LogUtil.getInstance();
    
    
    }
    

    static getNullInstance(): PickupBehavior | null {
        if (JThrowable.pending !== null) return null;
        if (PickupBehavior.NULL_PICKUP_BEHAVIOR == changetype<Object | null>(jnp<NullUtil | null>(NullUtil.getInstance()).NULL_OBJECT)) { if (JThrowable.pending !== null) return null;
            { const jt = new PickupBehavior().jinit_PickupBehavior_2(CollidableCompositeLayer.getNullInstance(), 0); if (JThrowable.pending !== null) return null; PickupBehavior.NULL_PICKUP_BEHAVIOR = jt; }; if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return changetype<PickupBehavior | null>(PickupBehavior.NULL_PICKUP_BEHAVIOR);
    }
    

    jinit_PickupBehavior_2(ownerLayerInterface: CollidableCompositeLayer | null, countedIndex: i32): PickupBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_PickupBehavior();
        this.ownerLayerInterface = ownerLayerInterface;
        this.countedIndex = countedIndex;
        return this;
    }
    

    doPickup(pickupProcessorInterface: PickupProcessorInterface | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let healthInterfaceCompositeInterface: HealthInterfaceCompositeInterface | null = changetype<HealthInterfaceCompositeInterface | null>(this.ownerLayerInterface);
            if (jnn(jnn(healthInterfaceCompositeInterface).getHealthInterface()).isAlive()) { if (JThrowable.pending !== null) break;
                jnn(pickupProcessorInterface).process(this.ownerLayerInterface); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            this.logUtil!.put(commonStrings!.EXCEPTION, this, "doPickup", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    doPickupLayer(pickupLayerInterface: PickedUpLayerInterface | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let pickedUpLayerInterfaceFactoryInterface: PickedUpLayerInterfaceFactoryInterface | null = jnn(pickupLayerInterface).getPickedUpLayerInterfaceFactoryInterface(); if (JThrowable.pending !== null) break;
            let pickedUpLayerType: PickedUpLayerType | null = jnn(pickedUpLayerInterfaceFactoryInterface).getPickedUpLayerType(); if (JThrowable.pending !== null) break;
            let pickedUpLayerTypeFactory: PickedUpLayerTypeFactory | null = PickedUpLayerTypeFactory.getInstance(); if (JThrowable.pending !== null) break;
            if (pickedUpLayerType == jnn(pickedUpLayerTypeFactory).BEAM || pickedUpLayerType == jnn(pickedUpLayerTypeFactory).MINE || pickedUpLayerType == jnn(pickedUpLayerTypeFactory).PROJECTILE || pickedUpLayerType == jnn(pickedUpLayerTypeFactory).ENHANCEMENT) { if (JThrowable.pending !== null) break;
                this.add(changetype<CountedPickedUpLayerInterfaceFactoryInterface | null>(pickedUpLayerInterfaceFactoryInterface)); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (jnn(pickedUpLayerInterfaceFactoryInterface).getPickedUpLayerType() == jnn(pickedUpLayerTypeFactory).PART) { if (JThrowable.pending !== null) break;
                let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(this.ownerLayerInterface);
                jnn(collidableDestroyableDamageableLayer).addPart(pickedUpLayerInterfaceFactoryInterface); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (pickedUpLayerType == jnn(pickedUpLayerTypeFactory).NONE) { if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                let pickupProcessorInterface: PickupProcessorInterface | null = changetype<PickupProcessorInterface | null>(pickedUpLayerInterfaceFactoryInterface);
                this.doPickup(pickupProcessorInterface); if (JThrowable.pending !== null) break;
            } } } if (JThrowable.pending !== null) break;
            jnn(pickupLayerInterface).setPickedUp(); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            let commonStrings: CommonStrings | null = CommonStrings.getInstance(); if (JThrowable.pending !== null) return;
            PreLogUtil.putOE(commonStrings!.EXCEPTION, this, "doPickup", e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    add(countedPickedUpLayerInterfaceFactoryInterface: CountedPickedUpLayerInterfaceFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        let partIndex: i32 = countedPickedUpLayerInterfaceFactoryInterface!.getId() + this.countedIndex; if (JThrowable.pending !== null) return;
        this.addAt(countedPickedUpLayerInterfaceFactoryInterface, partIndex); if (JThrowable.pending !== null) return;
    }
    

    addAt(countedPickedUpLayerInterfaceFactoryInterface: CountedPickedUpLayerInterfaceFactoryInterface | null, partIndex: i32): void {
        if (JThrowable.pending !== null) return;
        let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(this.ownerLayerInterface);
        let countedLayerInterfaceFactory: CountedLayerInterfaceFactoryPart | null = changetype<CountedLayerInterfaceFactoryPart | null>(JArrays.get(collidableDestroyableDamageableLayer!.getPartInterfaceArray(), partIndex)); if (JThrowable.pending !== null) return;
        countedLayerInterfaceFactory!.setTotal(countedLayerInterfaceFactory!.getTotal() + countedPickedUpLayerInterfaceFactoryInterface!.getTotal()); if (JThrowable.pending !== null) return;
    }
    

    getFirstAvailableCountedLayerInterfaceFactory(pickedUpLayerTypeArray: StaticArray<PickedUpLayerType | null> | null): CountedLayerInterfaceFactoryPart | null {
        if (JThrowable.pending !== null) return null;
        let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(this.ownerLayerInterface);
        let partInterfaceArray: StaticArray<PartInterface | null> | null = collidableDestroyableDamageableLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return null;
        let size: i32 = partInterfaceArray!.length;
        let nextCountedLayerInterfaceFactory: CountedLayerInterfaceFactoryPart | null = null;
        let countedPickedUpLayerInterfaceFactory: CountedPickedUpLayerInterfaceFactory | null = null;
        for (let index: i32 = this.countedIndex; index < size; index++) {
            { const jt = changetype<CountedLayerInterfaceFactoryPart | null>(JArrays.get(collidableDestroyableDamageableLayer!.getPartInterfaceArray(), index)); if (JThrowable.pending !== null) return null; nextCountedLayerInterfaceFactory = jt; }; if (JThrowable.pending !== null) return null;
            { const jt = nextCountedLayerInterfaceFactory!.getCountedPickedUpLayerInterfaceFactory(); if (JThrowable.pending !== null) return null; countedPickedUpLayerInterfaceFactory = jt; }; if (JThrowable.pending !== null) return null;
            for (let index2: i32 = pickedUpLayerTypeArray!.length; --index2 >= 0; ) {
                if (countedPickedUpLayerInterfaceFactory!.getPickedUpLayerType() == JArrays.get(pickedUpLayerTypeArray, index2)) { if (JThrowable.pending !== null) return null;
                    if (nextCountedLayerInterfaceFactory!.getTotal() > 0) { if (JThrowable.pending !== null) return null;
                        return nextCountedLayerInterfaceFactory;
                    } if (JThrowable.pending !== null) return null;
                } if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return CountedLayerInterfaceFactoryPart.NULL_COUNTED_LAYER_INTERFACE_FACTORY;
    }
    

    getCountedLayerInterfaceFactoryForSlot(slotIndex: i32): CountedLayerInterfaceFactoryPart | null {
        if (JThrowable.pending !== null) return null;
        let currentSlot: i32 = 0;
        let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = changetype<CollidableDestroyableDamageableLayer | null>(this.ownerLayerInterface);
        let partInterfaceArray: StaticArray<PartInterface | null> | null = collidableDestroyableDamageableLayer!.getPartInterfaceArray(); if (JThrowable.pending !== null) return null;
        let size: i32 = partInterfaceArray!.length;
        let nextCountedLayerInterfaceFactory: CountedLayerInterfaceFactoryPart | null = null;
        for (let index: i32 = this.countedIndex; index < size; index++) {
            { const jt = changetype<CountedLayerInterfaceFactoryPart | null>(JArrays.get(collidableDestroyableDamageableLayer!.getPartInterfaceArray(), index)); if (JThrowable.pending !== null) return null; nextCountedLayerInterfaceFactory = jt; }; if (JThrowable.pending !== null) return null;
            if (nextCountedLayerInterfaceFactory!.getTotal() > 0) { if (JThrowable.pending !== null) return null;
                if (currentSlot == slotIndex) {
                    return nextCountedLayerInterfaceFactory;
                } else {
                    currentSlot++;
                }
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return CountedLayerInterfaceFactoryPart.NULL_COUNTED_LAYER_INTERFACE_FACTORY;
    }
    

    getCountedIndex(): i32 {
        return this.countedIndex;
    }
}

