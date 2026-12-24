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
// package org.allbinary.media.graphics.geography.map.racetrack.drop
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.BasicArrayListD
// import org.allbinary.util.BasicArrayListUtil
// import org.allbinary.layer.LayerInterfaceFactoryInterface

@global export class RaceTrackAdjacentDropLayerFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.drop.RaceTrackAdjacentDropLayerFactory";
    }

    @lazy static jclinitDone: bool = false;

    static jclinit(): void {
        if (RaceTrackAdjacentDropLayerFactory.jclinitDone) return;
        const jsaved = JThrowable.take(); RaceTrackAdjacentDropLayerFactory.jclinitRun(); if (jsaved !== null) JThrowable.pending = jsaved;
    }
    static jclinitRun(): void {
        RaceTrackAdjacentDropLayerFactory.jclinitDone = true;
        RaceTrackAdjacentDropLayerFactory.jclinit_DROP_LAYER_FACTORY(); if (JThrowable.pending !== null) return;
    }
    @lazy static jv_DROP_LAYER_FACTORY: RaceTrackAdjacentDropLayerFactory | null = null;
    static get DROP_LAYER_FACTORY(): RaceTrackAdjacentDropLayerFactory | null {
        RaceTrackAdjacentDropLayerFactory.jclinit();
        return RaceTrackAdjacentDropLayerFactory.jv_DROP_LAYER_FACTORY;
    }
    static set DROP_LAYER_FACTORY(value: RaceTrackAdjacentDropLayerFactory | null) {
        RaceTrackAdjacentDropLayerFactory.jclinit();
        RaceTrackAdjacentDropLayerFactory.jv_DROP_LAYER_FACTORY = value;
    }
    static jclinit_DROP_LAYER_FACTORY(): void {
        RaceTrackAdjacentDropLayerFactory.jv_DROP_LAYER_FACTORY = new RaceTrackAdjacentDropLayerFactory().jinit_RaceTrackAdjacentDropLayerFactory_0();
    }
    list: BasicArrayList | null = null;
    basicArrayListUtil: BasicArrayListUtil | null = null;

    jfields_RaceTrackAdjacentDropLayerFactory(): void {
    this.list = new BasicArrayListD().jinit_BasicArrayListD_0();
    this.basicArrayListUtil = BasicArrayListUtil.getInstance();
    }
    

    jinit_RaceTrackAdjacentDropLayerFactory_0(): RaceTrackAdjacentDropLayerFactory {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_RaceTrackAdjacentDropLayerFactory();
        return this;
    }
    

    clear(): void {
        if (JThrowable.pending !== null) return;
        this.list!.clear(); if (JThrowable.pending !== null) return;
    }
    

    static getInstance(): RaceTrackAdjacentDropLayerFactory | null {
        return RaceTrackAdjacentDropLayerFactory.DROP_LAYER_FACTORY;
    }
    

    getSize(): i32 {
        if (JThrowable.pending !== null) return 0;
        return this.list!.size();
    }
    

    getRandomInstance(): LayerInterfaceFactoryInterface | null {
        if (JThrowable.pending !== null) return null;
        return changetype<LayerInterfaceFactoryInterface | null>(this.basicArrayListUtil!.getRandom(this.list));
    }
    

    add(layerInterfaceFactoryInterface: LayerInterfaceFactoryInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.list!.add(layerInterfaceFactoryInterface); if (JThrowable.pending !== null) return;
    }
}

