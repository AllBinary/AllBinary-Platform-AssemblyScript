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
// package org.allbinary.media.graphics.geography.map.racetrack
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.media.graphics.geography.map.BasicGeographicMap
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionBaseFactory
// import org.allbinary.media.graphics.geography.map.GeographicMapCellPositionFactoryInterface
// import org.allbinary.media.graphics.geography.map.GeographicMapCellTypeFactory

@global export class BasicGeographicMapFactory extends JObject {

    jclassName(): string {
        return "org.allbinary.media.graphics.geography.map.racetrack.BasicGeographicMapFactory";
    }

    jinit_BasicGeographicMapFactory_0(): BasicGeographicMapFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance5(raceTrackInfo: RaceTrackInfo | null, raceTrackData: RaceTrackData | null, tiledLayerFactoryInterface: AllBinaryTiledLayerFactoryInterface | null, geographicMapCellPositionFactoryInterface: GeographicMapCellPositionFactoryInterface | null, geographicMapCellTypeFactory: GeographicMapCellTypeFactory | null): BasicGeographicMap | null {
        if (JThrowable.pending !== null) return null;
        return new BasicGeographicMap().jinit_BasicGeographicMap_9(jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).getAt(jnp(raceTrackInfo!.getId()).intValue() + 100 + 1), raceTrackInfo!.getName(), raceTrackData!.getCellTypeIdToGeographicMapCellTypeArray(), tiledLayerFactoryInterface!.getMiniInstance(raceTrackData), jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).CLEAR_COLOR, jnp<BasicColorFactory | null>(BasicColorFactory.getInstance()).CLEAR_COLOR, geographicMapCellPositionFactoryInterface, new GeographicMapCellPositionBaseFactory().jinit_GeographicMapCellPositionBaseFactory_0(), geographicMapCellTypeFactory);
    }
}

