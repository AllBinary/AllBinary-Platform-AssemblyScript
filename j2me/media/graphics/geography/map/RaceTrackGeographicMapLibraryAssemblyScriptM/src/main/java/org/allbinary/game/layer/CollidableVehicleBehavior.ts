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
// import org.allbinary.game.layer.pickup.PickedUpLayerInterface
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.game.collision.CollidableInterfaceCompositeInterface
// import org.allbinary.game.collision.CollisionType
// import org.allbinary.game.collision.CollisionTypeFactory
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableBehavior
// import org.allbinary.game.layer.special.CollidableDestroyableDamageableLayer

@global export class CollidableVehicleBehavior extends CollidableDestroyableDamageableBehavior {

    jclassName(): string {
        return "org.allbinary.game.layer.CollidableVehicleBehavior";
    }
    totalImpactVelocity: i64 = 0;
    halfImpactVelocityX: i64 = 0;
    halfImpactVelocityY: i64 = 0;

    jfields_CollidableVehicleBehavior(): void {
    this.totalImpactVelocity = (<i64>0);
    this.halfImpactVelocityX = 0;
    this.halfImpactVelocityY = 0;
    }
    

    jinit_CollidableVehicleBehavior_1(collidable: bool): CollidableVehicleBehavior {
        if (JThrowable.pending !== null) return this;
        super.jinit_CollidableDestroyableDamageableBehavior_1(collidable);
        this.jfields_CollidableVehicleBehavior();
        return this;
    }
    

    collide(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableCompositeLayer | null): void {
        if (JThrowable.pending !== null) return;
        let collisionTypeFactory: CollisionTypeFactory | null = CollisionTypeFactory.getInstance(); if (JThrowable.pending !== null) return;
        let collisionType: CollisionType | null = jnp<CollidableBaseBehavior | null>(collidableInterfaceCompositeInterface!.getCollidableInferface()).getCollisionTypeWith(ownerLayer); if (JThrowable.pending !== null) return;
        if (collisionType == collisionTypeFactory!.PICKUP) {
            let collidableDestroyableDamageableLayer: CollidableDestroyableDamageableLayer | null = (changetype<CollidableDestroyableDamageableLayer | null>(ownerLayer));
            jnp<PickupBehavior | null>(collidableDestroyableDamageableLayer!.getPickupBehavior()).doPickupLayer(changetype<PickedUpLayerInterface | null>(collidableInterfaceCompositeInterface)); if (JThrowable.pending !== null) return;
        } else if (collisionType == collisionTypeFactory!.COLLISION) {
            super.collide(ownerLayer, collidableInterfaceCompositeInterface); if (JThrowable.pending !== null) return;
        } else {
            this.collideVehicle(ownerLayer, changetype<VehiclePropertiesCompositeInterface | null>(collidableInterfaceCompositeInterface)); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    collideInterface(ownerLayer: CollidableCompositeLayer | null, collidableInterfaceCompositeInterface: CollidableInterfaceCompositeInterface | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log("Don't Use Interface Version It Is Slower", this); if (JThrowable.pending !== null) return;
    }
    

    collideVehicle(ownerLayer: CollidableCompositeLayer | null, vehiclePropertiesCompositeInterface: VehiclePropertiesCompositeInterface | null): void {
        if (JThrowable.pending !== null) return;
        let ownerVehicleLayerInterface: VehiclePropertiesCompositeInterface | null = (changetype<VehiclePropertiesCompositeInterface | null>(ownerLayer));
        let ownerVehicleProperties: VehicleProperties | null = ownerVehicleLayerInterface!.getVehicleProperties(); if (JThrowable.pending !== null) return;
        let vehicleProperties: VehicleProperties | null = vehiclePropertiesCompositeInterface!.getVehicleProperties(); if (JThrowable.pending !== null) return;
        let impactVelocityX: i64 = jnp(jnp<VelocityProperties | null>(ownerVehicleProperties!.getVelocityProperties()).getVelocityXBasicDecimalP()).getUnscaled() - jnp(jnp<VelocityProperties | null>(vehicleProperties!.getVelocityProperties()).getVelocityXBasicDecimalP()).getUnscaled(); if (JThrowable.pending !== null) return;
        let impactVelocityY: i64 = jnp(jnp<VelocityProperties | null>(ownerVehicleProperties!.getVelocityProperties()).getVelocityYBasicDecimalP()).getUnscaled() - jnp(jnp<VelocityProperties | null>(vehicleProperties!.getVelocityProperties()).getVelocityYBasicDecimalP()).getUnscaled(); if (JThrowable.pending !== null) return;
        if (impactVelocityX != (<i64>0)) {
            this.halfImpactVelocityX = (impactVelocityX >> 1);
            jnp(jnp<VelocityProperties | null>(ownerVehicleProperties!.getVelocityProperties()).getVelocityXBasicDecimalP()).addlong(this.halfImpactVelocityX); if (JThrowable.pending !== null) return;
            jnp(jnp<VelocityProperties | null>(vehicleProperties!.getVelocityProperties()).getVelocityXBasicDecimalP()).addlong(this.halfImpactVelocityX); if (JThrowable.pending !== null) return;
        } else {
        } if (JThrowable.pending !== null) return;
        if (impactVelocityY != (<i64>0)) {
            this.halfImpactVelocityY = (impactVelocityY >> 1);
            jnp(jnp<VelocityProperties | null>(ownerVehicleProperties!.getVelocityProperties()).getVelocityYBasicDecimalP()).addlong(this.halfImpactVelocityY); if (JThrowable.pending !== null) return;
            jnp(jnp<VelocityProperties | null>(vehicleProperties!.getVelocityProperties()).getVelocityXBasicDecimalP()).addlong(this.halfImpactVelocityY); if (JThrowable.pending !== null) return;
        } else {
        } if (JThrowable.pending !== null) return;
        this.collideFriction(ownerVehicleLayerInterface); if (JThrowable.pending !== null) return;
        this.collideFriction(vehiclePropertiesCompositeInterface); if (JThrowable.pending !== null) return;
        this.totalImpactVelocity = impactVelocityX + impactVelocityY;
    }
    

    collideFriction(vehiclePropertiesCompositeInterface: VehiclePropertiesCompositeInterface | null): void {
        if (JThrowable.pending !== null) return;
        let vehicleFrictionProperties: VehicleFrictionProperties | null = jnp<VehicleProperties | null>(vehiclePropertiesCompositeInterface!.getVehicleProperties()).getVehicleFrictionProperties(); if (JThrowable.pending !== null) return;
        jnp<VehicleFrictionProperties | null>(jnp<VehicleProperties | null>(vehiclePropertiesCompositeInterface!.getVehicleProperties()).getVehicleFrictionProperties()).friction(jnp<VehicleProperties | null>(vehiclePropertiesCompositeInterface!.getVehicleProperties()).getVelocityProperties(), vehicleFrictionProperties!.getCrashFrictionNominator()); if (JThrowable.pending !== null) return;
    }
}

