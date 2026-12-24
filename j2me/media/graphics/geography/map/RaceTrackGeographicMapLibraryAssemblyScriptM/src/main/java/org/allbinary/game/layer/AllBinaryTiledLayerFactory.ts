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
// package org.allbinary.game.layer
// import javax.microedition.lcdui.game.TiledLayer
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.graphics.geography.map.racetrack.AllBinaryTiledLayerFactoryInterface
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackData
// import org.allbinary.media.graphics.geography.map.racetrack.RaceTrackInfo
// import org.allbinary.media.graphics.geography.map.racetrack.TiledLayerFactory

@global export class AllBinaryTiledLayerFactory extends JObject implements AllBinaryTiledLayerFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.AllBinaryTiledLayerFactory";
    }

    jinit_AllBinaryTiledLayerFactory_0(): AllBinaryTiledLayerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance2(raceTrackInfo: RaceTrackInfo | null, raceTrackData: RaceTrackData | null): AllBinaryTiledLayer | null {
        if (JThrowable.pending !== null) return null;
        let allbinaryTiledLayer: AllBinaryTiledLayer | null = null;
        let tiledLayer: TiledLayer | null = new TiledLayerFactory().jinit_TiledLayerFactory_0()!.getInstance1(raceTrackData); if (JThrowable.pending !== null) return null;
        { const jt = new AllBinaryJ2METiledLayer().jinit_AllBinaryJ2METiledLayer_4(raceTrackData!.getId(), tiledLayer, raceTrackData!.getMapArray(), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED!.intValue()); if (JThrowable.pending !== null) return null; allbinaryTiledLayer = jt; }; if (JThrowable.pending !== null) return null;
        allbinaryTiledLayer!.setCells(raceTrackData!.getMapArray()); if (JThrowable.pending !== null) return null;
        return allbinaryTiledLayer;
    }
    

    getMiniInstance(raceTrackData: RaceTrackData | null): AllBinaryTiledLayer | null {
        if (JThrowable.pending !== null) return null;
        let smallIntegerSingletonFactory: SmallIntegerSingletonFactory | null = SmallIntegerSingletonFactory.getInstance(); if (JThrowable.pending !== null) return null;
        let tiledLayer: TiledLayer | null = new TiledLayerFactory().jinit_TiledLayerFactory_0()!.getMiniInstance(raceTrackData); if (JThrowable.pending !== null) return null;
        let allbinaryTiledLayer: AllBinaryTiledLayer | null = new AllBinaryJ2METiledLayer().jinit_AllBinaryJ2METiledLayer_4(smallIntegerSingletonFactory!.getAt(jnp(raceTrackData!.getId()).intValue() + 100 + 1), tiledLayer, raceTrackData!.getMapArray(), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).RED!.intValue()); if (JThrowable.pending !== null) return null;
        allbinaryTiledLayer!.setCells(raceTrackData!.getMapArray()); if (JThrowable.pending !== null) return null;
        return allbinaryTiledLayer;
    }
}

