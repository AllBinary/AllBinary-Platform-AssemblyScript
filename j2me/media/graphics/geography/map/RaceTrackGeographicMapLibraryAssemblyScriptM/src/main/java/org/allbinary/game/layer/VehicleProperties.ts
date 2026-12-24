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
// import org.allbinary.game.physics.velocity.VelocityProperties

@global export class VehicleProperties extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.VehicleProperties";
    }
    velocityProperties: VelocityProperties | null = null;
    vehicleFrictionProperties: VehicleFrictionProperties | null = null;

    jfields_VehicleProperties(): void {
    
    
    }
    

    jinit_VehicleProperties_2(velocityProperties: VelocityProperties | null, vehicleFrictionProperties: VehicleFrictionProperties | null): VehicleProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_VehicleProperties();
        this.velocityProperties = velocityProperties;
        this.vehicleFrictionProperties = vehicleFrictionProperties;
        return this;
    }
    

    getVehicleFrictionProperties(): VehicleFrictionProperties | null {
        return this.vehicleFrictionProperties;
    }
    

    setVehicleFrictionProperties(vehicleFrictionProperties: VehicleFrictionProperties | null): void {
        if (JThrowable.pending !== null) return;
        this.vehicleFrictionProperties = vehicleFrictionProperties;
    }
    

    getVelocityProperties(): VelocityProperties | null {
        return this.velocityProperties;
    }
}

