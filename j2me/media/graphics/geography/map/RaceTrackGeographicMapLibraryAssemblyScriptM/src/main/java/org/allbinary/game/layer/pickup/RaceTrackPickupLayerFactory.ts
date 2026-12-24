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
// import org.allbinary.layer.AllBinaryLayer
// import org.allbinary.layer.AllBinaryLayerFactoryInterface

@global export class RaceTrackPickupLayerFactory extends JObject implements AllBinaryLayerFactoryInterface {

    jclassName(): string {
        return "org.allbinary.game.layer.pickup.RaceTrackPickupLayerFactory";
    }

    jinit_RaceTrackPickupLayerFactory_0(): RaceTrackPickupLayerFactory {
        super.jinit_JObject_0();
        return this;
    }
    

    getInstance(): AllBinaryLayer | null {
        if (JThrowable.pending !== null) return null;
        return new RaceTrackPickupLayer().jinit_RaceTrackPickupLayer_0();
    }
}

