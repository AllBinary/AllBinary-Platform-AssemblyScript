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
// package org.allbinary.game.layer
// import org.allbinary.animation.transition.shake.NoShakeAnimationListener
// import org.allbinary.animation.transition.shake.ShakeAnimationListener
// import org.allbinary.animation.transition.shake.ShakeAnimationListenerFactory
// import org.allbinary.game.configuration.GameConfigurationCentral
// import org.allbinary.game.tick.TickableInterface
// import org.allbinary.media.AllBinaryNoVibration
// import org.allbinary.media.AllBinaryVibration
// import org.allbinary.media.AllBinaryVibrationME

@global export class AdvancedRTSProperties extends JObject {

    jclassName(): string {
        return "org.allbinary.game.layer.AdvancedRTSProperties";
    }
    shakeListener: ShakeAnimationListener | null = null;
    vibration: AllBinaryVibrationME | null = null;
    duration: i32 = 0;
    waypointBehaviorBase: TickableInterface | null = null;

    jfields_AdvancedRTSProperties(): void {
    
    
    
    
    }
    

    static createPropertiesSimulated(): AdvancedRTSProperties | null {
        if (JThrowable.pending !== null) return null;
        return new AdvancedRTSProperties().jinit_AdvancedRTSProperties_4(NoShakeAnimationListener.NO_SHAKE_ANIMATION_LISTENER, AllBinaryNoVibration.NO_VIBRATION, 0, new WaypointBehaviorBase().jinit_WaypointBehaviorBase_0());
    }
    

    static createProperties(): AdvancedRTSProperties | null {
        if (JThrowable.pending !== null) return null;
        return new AdvancedRTSProperties().jinit_AdvancedRTSProperties_4(ShakeAnimationListenerFactory.getInstance(), AllBinaryVibration.getInstance(), jnp(jnp<GameConfigurationCentral | null>(GameConfigurationCentral.getInstance()).VIBRATION!.getValue()).intValue() * 100, new WaypointBehaviorBase().jinit_WaypointBehaviorBase_0());
    }
    

    jinit_AdvancedRTSProperties_4(shakeListener: ShakeAnimationListener | null, vibration: AllBinaryVibrationME | null, duration: i32, waypointBehaviorBase: TickableInterface | null): AdvancedRTSProperties {
        if (JThrowable.pending !== null) return this;
        super.jinit_JObject_0();
        this.jfields_AdvancedRTSProperties();
        this.shakeListener = shakeListener;
        this.vibration = vibration;
        this.duration = duration;
        this.waypointBehaviorBase = waypointBehaviorBase;
        return this;
    }
}

