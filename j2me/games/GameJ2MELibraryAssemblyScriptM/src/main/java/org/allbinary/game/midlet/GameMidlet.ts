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
// package org.allbinary.game.midlet
// import java.util.Enumeration
// import javax.microedition.lcdui.Canvas
// import javax.microedition.lcdui.Command
// import javax.microedition.lcdui.CommandListener
// import javax.microedition.lcdui.Displayable
// import javax.microedition.lcdui.NullCanvas
// import javax.microedition.midlet.MIDletStateChangeException
// import org.allbinary.J2MEUtil
// import org.allbinary.TsUtil
// import org.allbinary.business.advertisement.GameAdStateFactory
// import org.allbinary.canvas.FullScreenUtil
// import org.allbinary.canvas.GameStatisticsFactory
// import org.allbinary.debug.DebugFactory
// import org.allbinary.debug.DebugInterface
// import org.allbinary.game.GameAdState
// import org.allbinary.game.GameInfo
// import org.allbinary.game.GameMode
// import org.allbinary.game.GameStrings
// import org.allbinary.game.GameTypeFactory
// import org.allbinary.game.PlayerTypesFactory
// import org.allbinary.game.commands.GameCommandsFactory
// import org.allbinary.game.configuration.GameOptionsForm
// import org.allbinary.game.configuration.GameOptionsFormFactory
// import org.allbinary.game.configuration.InGameFeatures
// import org.allbinary.game.configuration.InGameOptionsForm
// import org.allbinary.game.configuration.InGameOptionsFormFactory
// import org.allbinary.game.configuration.LoadGameForm
// import org.allbinary.game.configuration.event.ChangedGameFeatureListener
// import org.allbinary.game.configuration.event.GameFeatureEventHandler
// import org.allbinary.game.configuration.feature.Features
// import org.allbinary.game.configuration.feature.GameFeatureFormUtil
// import org.allbinary.game.configuration.feature.MainFeatureFactory
// import org.allbinary.game.configuration.persistance.GamePersistanceSingleton
// import org.allbinary.game.configuration.persistance.KeyValuePersistance
// import org.allbinary.game.displayable.canvas.AllBinaryGameCanvas
// import org.allbinary.game.displayable.canvas.BasicPaintablesCanvas
// import org.allbinary.game.displayable.canvas.DemoCanvas
// import org.allbinary.game.displayable.canvas.GameCanvasRunnableInterface
// import org.allbinary.game.displayable.canvas.GameEventHandlerUtil
// import org.allbinary.game.displayable.canvas.GameInputMappingCanvas
// import org.allbinary.game.displayable.canvas.GameInputMappingInstructionsCanvas
// import org.allbinary.game.displayable.canvas.MenuListener
// import org.allbinary.game.displayable.canvas.NullGameCanvasRunnable
// import org.allbinary.game.input.TextNotificationUtil
// import org.allbinary.game.layer.AllBinaryGameLayerManager
// import org.allbinary.game.layer.hud.event.GameNotificationEventHandler
// import org.allbinary.game.paint.help.HelpPaintable
// import org.allbinary.game.score.HighScoreCommands
// import org.allbinary.game.score.HighScoreCommandsFactory
// import org.allbinary.game.score.displayable.HighScoreTextBox
// import org.allbinary.game.score.displayable.HighScoreUtil
// import org.allbinary.game.score.displayable.HighScoresCanvas
// import org.allbinary.game.state.GameStateFactory
// import org.allbinary.graphics.ResizableListenerHandler
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvas
// import org.allbinary.graphics.canvas.transition.progress.ProgressCanvasFactory
// import org.allbinary.graphics.color.BasicColorFactory
// import org.allbinary.graphics.color.ColorChangeEventHandler
// import org.allbinary.graphics.displayable.CanvasStrings
// import org.allbinary.graphics.displayable.MyCanvas
// import org.allbinary.graphics.displayable.command.MyCommandsFactory
// import org.allbinary.graphics.displayable.screen.AboutCommandProcessor
// import org.allbinary.graphics.displayable.screen.AboutPaintableFactory
// import org.allbinary.graphics.displayable.screen.CommandForm
// import org.allbinary.graphics.displayable.screen.WebCommandProcessor
// import org.allbinary.input.AllBinarySensorManager
// import org.allbinary.input.event.VirtualKeyboardEventHandler
// import org.allbinary.input.motion.gesture.observer.BasicMotionGesturesHandler
// import org.allbinary.logic.communication.log.ForcedLogUtil
// import org.allbinary.logic.communication.log.PreLogUtil
// import org.allbinary.logic.math.SmallIntegerSingletonFactory
// import org.allbinary.logic.string.StringMaker
// import org.allbinary.logic.system.security.licensing.ClientInformationFactory
// import org.allbinary.logic.system.security.licensing.InApplicationPurchaseFactory
// import org.allbinary.logic.system.security.licensing.LockableFeature
// import org.allbinary.logic.system.security.licensing.LockableFeatureFactory
// import org.allbinary.logic.util.event.AllBinaryEventObject
// import org.allbinary.logic.util.event.EventStrings
// import org.allbinary.media.audio.AllBinaryMediaManager
// import org.allbinary.midlet.MidletStrings
// import org.allbinary.midlet.ProgressMidlet
// import org.allbinary.thread.NullThread
// import org.allbinary.thread.ThreadFactoryUtil
// import org.allbinary.thread.ThreadUtil
// import org.allbinary.time.TimeDelayHelper
// import org.allbinary.util.BasicArrayList
// import org.allbinary.util.EnumerationUtil
// import org.allbinary.logic.StdUtil
// import org.allbinary.util.ABHashtable

@global export class GameMidlet extends ProgressMidlet implements CommandListener {

    jclassName(): string {
        return "org.allbinary.game.midlet.GameMidlet";
    }
    enumerationUtil: EnumerationUtil | null = null;
    basicColorFactory: BasicColorFactory | null = null;
    features: Features | null = null;
    midletStrings: MidletStrings | null = null;
    myCommandsFactory: MyCommandsFactory | null = null;
    gameStrings: GameStrings | null = null;
    gameAdStateFactory: GameAdStateFactory | null = null;
    gameStateFactory: GameStateFactory | null = null;
    tsUtil: TsUtil | null = null;
    DISPLAYABLE: string | null = null;
    COMMAND_NAME: string | null = null;
    NO_COMMAND: string | null = null;
    NO_DISPLAYABLE: string | null = null;
    COMMAND_ACTION: string | null = null;
    PAUSE_APP_BACKGROUND: string | null = null;
    UN_PAUSE_APP_BACKGROUND: string | null = null;
    aboutCommandProcessor: AboutCommandProcessor | null = null;
    webCommandProcessor: WebCommandProcessor | null = null;
    gameMidletStateFactory: GameMidletStateFactory | null = null;
    gameStartTimeHelper: TimeDelayHelper | null = null;
    fullScreenUtil: FullScreenUtil | null = null;
    debugInterface: DebugInterface | null = null;
    allbinaryGameCanvasRunnableInterface: GameCanvasRunnableInterface | null = null;
    thread: JThread | null = null;
    loadGameForm: CommandForm | null = null;
    isFullScreen: bool = false;
    resized: bool = false;
    startedBefore: bool = false;

    jfields_GameMidlet(): void {
    this.enumerationUtil = EnumerationUtil.getInstance();
    this.basicColorFactory = BasicColorFactory.getInstance();
    this.features = Features.getInstance();
    this.midletStrings = MidletStrings.getInstance();
    this.myCommandsFactory = MyCommandsFactory.getInstance();
    this.gameStrings = GameStrings.getInstance();
    this.gameAdStateFactory = GameAdStateFactory.getInstance();
    this.gameStateFactory = GameStateFactory.getInstance();
    this.tsUtil = TsUtil.getInstance();
    this.DISPLAYABLE = " Displayable: ";
    this.COMMAND_NAME = "command Name/Label: ";
    this.NO_COMMAND = "No Command";
    this.NO_DISPLAYABLE = "No Displayable";
    this.COMMAND_ACTION = JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("GameMidlet::")).append(this.midletStrings!.COMMAND_ACTION));
    this.PAUSE_APP_BACKGROUND = "pauseAppBackground";
    this.UN_PAUSE_APP_BACKGROUND = "unPauseAppBackground";
    this.aboutCommandProcessor = AboutCommandProcessor.getInstance();
    this.webCommandProcessor = WebCommandProcessor.getInstance();
    this.gameMidletStateFactory = GameMidletStateFactory.getInstance();
    this.gameStartTimeHelper = new TimeDelayHelper().jinit_TimeDelayHelper_1(240);
    this.fullScreenUtil = FullScreenUtil.getInstance();
    
    this.allbinaryGameCanvasRunnableInterface = NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE;
    this.thread = NullThread.NULL_THREAD;
    
    this.isFullScreen = false;
    this.resized = false;
    this.startedBefore = false;
    }
    

    jinit_GameMidlet_1(clientInformationFactory: ClientInformationFactory | null): GameMidlet {
        if (JThrowable.pending !== null) return this;
        super.jinit_ProgressMidlet_1(clientInformationFactory);
        this.jfields_GameMidlet();
        jnp<SmallIntegerSingletonFactory | null>(SmallIntegerSingletonFactory.getInstance()).initWithRange(0x291, 6); if (JThrowable.pending !== null) return this;
        { const jt = CommandForm.getNullCommandForm(); if (JThrowable.pending !== null) return this; this.loadGameForm = jt; }; if (JThrowable.pending !== null) return this;
        let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return this;
        progressCanvas!.init(this); if (JThrowable.pending !== null) return this;
        jnp<GameFeatureEventHandler | null>(GameFeatureEventHandler.getInstance()).addListenerInterface(ChangedGameFeatureListener.getInstance()); if (JThrowable.pending !== null) return this;
        jnp<GamePersistanceSingleton | null>(GamePersistanceSingleton.getInstance()).clear(); if (JThrowable.pending !== null) return this;
        { const jt = DebugFactory.getInstance(); if (JThrowable.pending !== null) return this; this.debugInterface = jt; }; if (JThrowable.pending !== null) return this;
        this.init(); if (JThrowable.pending !== null) return this;
        return this;
    }
    

    init(): void {
    }
    

    setDemo(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return; }
    }
    

    createGame(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return; }
    }
    

    mediaShutdown(): void {
        if (JThrowable.pending !== null) return;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return; }
    }
    

    stopAll(): void {
    }
    

    pauseApp(): void {
        if (JThrowable.pending !== null) return;
        this.pauseAppBackground(true); if (JThrowable.pending !== null) return;
        let gameAdState: GameAdState | null = this.gameAdStateFactory!.getCurrentInstance(); if (JThrowable.pending !== null) return;
        jnp(gameAdState!.getAdvertisements()).stopAll(); if (JThrowable.pending !== null) return;
    }
    

    pauseAppBackground(background: bool): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.PAUSE_APP_BACKGROUND); if (JThrowable.pending !== null) return;
        if (changetype<Object | null>(this.allbinaryGameCanvasRunnableInterface) != changetype<Object | null>(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE)) {
            this.allbinaryGameCanvasRunnableInterface!.pause(); if (JThrowable.pending !== null) return;
        } else {
            this.logUtil!.putF("<<<<<< Null", this, this.PAUSE_APP_BACKGROUND); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp<AllBinarySensorManager | null>(AllBinarySensorManager.getInstance()).shutdown(); if (JThrowable.pending !== null) return;
    }
    

    unPauseApp(): void {
        if (JThrowable.pending !== null) return;
        this.unPauseAppBackground(true); if (JThrowable.pending !== null) return;
        let gameAdState: GameAdState | null = this.gameAdStateFactory!.getCurrentInstance(); if (JThrowable.pending !== null) return;
        jnp(gameAdState!.getAdvertisements()).startAll(); if (JThrowable.pending !== null) return;
    }
    

    unPauseAppBackground(background: bool): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.UN_PAUSE_APP_BACKGROUND); if (JThrowable.pending !== null) return;
        jnp<AllBinarySensorManager | null>(AllBinarySensorManager.getInstance()).init(); if (JThrowable.pending !== null) return;
        let gameCanvasRunnableInterface: GameCanvasRunnableInterface | null = this.allbinaryGameCanvasRunnableInterface;
        if (changetype<Object | null>(gameCanvasRunnableInterface) != changetype<Object | null>(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE)) {
            gameCanvasRunnableInterface!.unPause(); if (JThrowable.pending !== null) return;
        } else {
            this.logUtil!.putF("<<<<<< Null", this, this.UN_PAUSE_APP_BACKGROUND); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    destroyAppInRunnable(unconditional: bool, isProgress: bool): void {
        if (JThrowable.pending !== null) return;
        let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (isProgress) {
            progressCanvas!.start(); if (JThrowable.pending !== null) return;
            this.commandAction(this.myCommandsFactory!.SET_DISPLAYABLE, progressCanvas); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.destroyApp(unconditional); if (JThrowable.pending !== null) return;
        if (isProgress) {
            progressCanvas!.end(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    destroyApp(unconditional: bool): void {
        if (JThrowable.pending !== null) return;
        let METHOD_NAME: string | null = "GameMidlet::destroyApp";
        do {
            PreLogUtil.put(JObject.jtoString(GameStatisticsFactory.getInstance()), this, METHOD_NAME); if (JThrowable.pending !== null) break;
            let gameAdState: GameAdState | null = jnn(this.gameAdStateFactory).getCurrentInstance(); if (JThrowable.pending !== null) break;
            jnn(jnn(gameAdState).getAdvertisements()).stopAll(); if (JThrowable.pending !== null) break;
            if (!this.isDestroyed()) { if (JThrowable.pending !== null) break;
                this.stopGameCanvasRunnableInterface(); if (JThrowable.pending !== null) break;
                this.setGameCanvasRunnableInterface(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE); if (JThrowable.pending !== null) break;
                this.mediaShutdown(); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("Midlet Managment Error: Midlet Should Only Be Destroyed Once", this, METHOD_NAME); if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            super.destroyApp(true); if (JThrowable.pending !== null) break;
            PreLogUtil.put(jnn(this.commonStrings).END, this, METHOD_NAME); if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, METHOD_NAME, e); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.END, this, METHOD_NAME); if (JThrowable.pending !== null) return;
    }
    

    startApp(): void {
        if (JThrowable.pending !== null) return;
        do {
            let gameAdState: GameAdState | null = jnn(this.gameAdStateFactory).getCurrentInstance(); if (JThrowable.pending !== null) break;
            jnn(jnn(gameAdState).getAdvertisements()).startAll(); if (JThrowable.pending !== null) break;
            let START_APP: string | null = "startApp";
            jnn(this.logUtil).putF(jnn(this.commonStrings).START, this, START_APP); if (JThrowable.pending !== null) break;
            let gameCanvasRunnableInterface: Object | null = this.allbinaryGameCanvasRunnableInterface;
            if (gameCanvasRunnableInterface == changetype<Object | null>(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE)) { if (JThrowable.pending !== null) break;
                jnn(this.gameMidletStateFactory).setCurrentGameState(jnn(this.gameStateFactory).NO_GAME_STATE); if (JThrowable.pending !== null) break;
                this.setDemo(); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("GameCanvasRunnableInterface is available", this, START_APP); if (JThrowable.pending !== null) break;
                if (gameCanvasRunnableInterface == changetype<Object | null>(this.getCurrentDisplayable())) { if (JThrowable.pending !== null) break;
                    this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    jnn(this.logUtil).putF("GameCanvasRunnableInterface is not current displayable", this, START_APP); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(this.commonStrings!.EXCEPTION, this, "startApp", e); if (JThrowable.pending !== null) return;
            this.destroyApp(false); if (JThrowable.pending !== null) return;
            this.notifyDestroyed(); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    commandAction(command: Command | null, displayable: Displayable | null): void {
        if (JThrowable.pending !== null) return;
        do {
            let displayableAsString: string | null = this.NO_DISPLAYABLE;
            if (displayable != null) {
                { const jt = JObject.jtoString(displayable); if (JThrowable.pending !== null) break; displayableAsString = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            let label: string | null = this.NO_COMMAND;
            if (command != null) {
                { const jt = jnn(command).getLabel(); if (JThrowable.pending !== null) break; label = jt; }; if (JThrowable.pending !== null) break;
            } if (JThrowable.pending !== null) break;
            PreLogUtil.put(JObject.jtoString(jnn(jnn(jnn(jnn(new StringMaker().jinit_StringMaker_0()).append(this.COMMAND_NAME)).append(label)).append(this.DISPLAYABLE)).append(displayableAsString)), this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
            let gameCommandsFactory: GameCommandsFactory | null = GameCommandsFactory.getInstance(); if (JThrowable.pending !== null) break;
            let allbinaryGameCanvasRunnableInterface: GameCanvasRunnableInterface | null = this.allbinaryGameCanvasRunnableInterface;
            let gameCanvasRunnableInterface: Object | null = allbinaryGameCanvasRunnableInterface;
            if (command == jnn(gameCommandsFactory).SHOW_GAME_CANVAS) { if (JThrowable.pending !== null) break;
                if (changetype<Object | null>(jnn(this.getDisplay()).getCurrent()) != gameCanvasRunnableInterface && jnn(allbinaryGameCanvasRunnableInterface).getType() != jnn(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE).getType()) { if (JThrowable.pending !== null) break;
                    this.setDisplay(changetype<Displayable | null>(gameCanvasRunnableInterface)); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).CLOSE_AND_SHOW_GAME_CANVAS) { if (JThrowable.pending !== null) break;
                let menuListener: MenuListener | null = changetype<MenuListener | null>(displayable);
                jnn(menuListener).close(); if (JThrowable.pending !== null) break;
                this.setDisplay(changetype<Displayable | null>(gameCanvasRunnableInterface)); if (JThrowable.pending !== null) break;
                this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).EXIT_COMMAND) { if (JThrowable.pending !== null) break;
                if (jnn(jnn(GameMidletEventHandler.getInstance()).getEventListenerInterfaceListP()).size() == 0) { if (JThrowable.pending !== null) break;
                    this.exitProgress(true); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(GameMidletEventHandler.getInstance()).fireEvent(new DemoGameMidletEvent().jinit_DemoGameMidletEvent_2(this, jnn(DemoGameMidletStateFactory.getInstance()).NONE)); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).EXIT_WITHOUT_PROGRESS_COMMAND) { if (JThrowable.pending !== null) break;
                this.exitProgress(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).START_COMMAND || command == jnn(gameCommandsFactory).RESTART_COMMAND || command == jnn(gameCommandsFactory).CONTINUE_COMMAND) { if (JThrowable.pending !== null) break;
                if (jnn(this.gameMidletStateFactory).getCurrentGameState() != jnn(this.gameStateFactory).PLAYING_GAME_STATE || command == jnn(gameCommandsFactory).RESTART_COMMAND) { if (JThrowable.pending !== null) break;
                    if (jnn(this.gameStartTimeHelper).isTimeTNT()) { if (JThrowable.pending !== null) break;
                        if (command == jnn(gameCommandsFactory).START_COMMAND && this.isDemoLoading()) { if (JThrowable.pending !== null) break;
                            jnn(this.logUtil).putF("Trying to Start Game Before Loading Complete", this, jnn(this.midletStrings).COMMAND_ACTION); if (JThrowable.pending !== null) break;
                        } else { if (JThrowable.pending !== null) break;
                            this.startedBefore = true;
                            this.createGame(); if (JThrowable.pending !== null) break;
                            jnn(this.gameMidletStateFactory).setCurrentGameState(jnn(this.gameStateFactory).PLAYING_GAME_STATE); if (JThrowable.pending !== null) break;
                        } if (JThrowable.pending !== null) break;
                    } else { if (JThrowable.pending !== null) break;
                        jnn(this.logUtil).putF("Starting Game Too Often", this, jnn(this.midletStrings).COMMAND_ACTION); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    jnn(this.logUtil).putF("Already in playing state", this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).BUY_COMMAND) { if (JThrowable.pending !== null) break;
                let inApplicationPurchaseFactory: InApplicationPurchaseFactory | null = InApplicationPurchaseFactory.getInstance(); if (JThrowable.pending !== null) break;
                let list: BasicArrayList | null = jnn(LockableFeatureFactory.getInstance()).getList(); if (JThrowable.pending !== null) break;
                let lockableFeature: LockableFeature | null = changetype<LockableFeature | null>(jnn(list).get(0)); if (JThrowable.pending !== null) break;
                if (jnn(list).size() > 0 && !jnn(inApplicationPurchaseFactory).isPurchased(lockableFeature)) { if (JThrowable.pending !== null) break;
                    jnn(inApplicationPurchaseFactory).purchase(lockableFeature); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    jnn(TextNotificationUtil.getInstance()).fireSuccess("Already Purchased"); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).QUIT_COMMAND) { if (JThrowable.pending !== null) break;
                if (jnn(this.gameStartTimeHelper).isTimeTNT()) { if (JThrowable.pending !== null) break;
                    if ((displayable instanceof HighScoreTextBox)) {
                        let menuListener: MenuListener | null = changetype<MenuListener | null>(displayable);
                        jnn(menuListener).close(); if (JThrowable.pending !== null) break;
                    } if (JThrowable.pending !== null) break;
                    this.stopGameCanvasRunnableInterface(); if (JThrowable.pending !== null) break;
                    jnn(this.gameMidletStateFactory).setCurrentGameState(jnn(this.gameStateFactory).NO_GAME_STATE); if (JThrowable.pending !== null) break;
                    this.setDemo(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(this.myCommandsFactory).RESUME_COMMAND) { if (JThrowable.pending !== null) break;
                this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(this.myCommandsFactory).PAUSE_COMMAND) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(this.myCommandsFactory).SET_DISPLAYABLE) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                this.setDisplay(displayable); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                let menuListener: MenuListener | null = changetype<MenuListener | null>(displayable);
                jnn(menuListener).open(); if (JThrowable.pending !== null) break;
                this.setDisplay(displayable); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).START_TRACE) { if (JThrowable.pending !== null) break;
                jnn(this.debugInterface).start(); if (JThrowable.pending !== null) break;
                let gameCanvas: AllBinaryGameCanvas | null = changetype<AllBinaryGameCanvas | null>(allbinaryGameCanvasRunnableInterface);
                jnn(gameCanvas).addCommand(jnn(gameCommandsFactory).STOP_TRACE); if (JThrowable.pending !== null) break;
                jnn(gameCanvas).removeCommand(jnn(gameCommandsFactory).START_TRACE); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).STOP_TRACE) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                jnn(this.debugInterface).stop(); if (JThrowable.pending !== null) break;
                this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
                let gameCanvas: AllBinaryGameCanvas | null = changetype<AllBinaryGameCanvas | null>(allbinaryGameCanvasRunnableInterface);
                jnn(gameCanvas).addCommand(jnn(gameCommandsFactory).START_TRACE); if (JThrowable.pending !== null) break;
                jnn(gameCanvas).removeCommand(jnn(gameCommandsFactory).STOP_TRACE); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).DEFAULT_OPTIONS) { if (JThrowable.pending !== null) break;
                let tempDisplayable: Displayable | null = displayable;
                if ((tempDisplayable instanceof GameOptionsForm)) {
                    jnn(GameFeatureFormUtil.getInstance()).setDefault(changetype<CommandForm | null>(tempDisplayable)); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == GameInputMappingInstructionsCanvas.DISPLAY) { if (JThrowable.pending !== null) break;
                let tempDisplayable: Displayable | null = displayable;
                if ((tempDisplayable instanceof GameInputMappingCanvas)) {
                    let gameInputMappingCanvas: GameInputMappingCanvas | null = changetype<GameInputMappingCanvas | null>(tempDisplayable);
                    jnn(gameInputMappingCanvas).update(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, this.getInputMappingInstructionsCanvas()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (jnn(HighScoreCommandsFactory.getInstance()).isHighScoreCommand(command)) { if (JThrowable.pending !== null) break;
                let tempDisplayable: Displayable | null = displayable;
                if ((tempDisplayable instanceof HighScoresCanvas)) {
                    let highScoresCanvas: HighScoresCanvas | null = changetype<HighScoresCanvas | null>(tempDisplayable);
                    jnn(highScoresCanvas).updateCommand(command); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(HighScoreCommands.getInstance()).DISPLAY) { if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, this.createHighScoresCanvas()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == GameInputMappingInstructionsCanvas.CLOSE) { if (JThrowable.pending !== null) break;
                let menuListener: MenuListener | null = changetype<MenuListener | null>(displayable);
                jnn(menuListener).close(); if (JThrowable.pending !== null) break;
                this.commandAction(GameInputMappingCanvas.DISPLAY, NullCanvas.NULL_CANVAS); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == GameInputMappingCanvas.DISPLAY) { if (JThrowable.pending !== null) break;
                if (J2MEUtil.isHTML()) { if (JThrowable.pending !== null) break;
                    this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, this.getInputMappingCanvas()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == GameInputMappingCanvas.DEFAULT) { if (JThrowable.pending !== null) break;
                let tempDisplayable: Displayable | null = displayable;
                if ((tempDisplayable instanceof GameInputMappingCanvas)) {
                    let gameInputMappingCanvas: GameInputMappingCanvas | null = changetype<GameInputMappingCanvas | null>(tempDisplayable);
                    jnn(gameInputMappingCanvas).setDefault(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == InGameOptionsForm.DISPLAY) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) break;
                jnn(progressCanvas).addNormalPortion(50, "In Game Options"); if (JThrowable.pending !== null) break;
                let layerManager: AllBinaryGameLayerManager | null = this.createGameLayerManager(); if (JThrowable.pending !== null) break;
                let inGameOptionsFormFactory: InGameOptionsFormFactory | null = InGameOptionsFormFactory.getInstance(); if (JThrowable.pending !== null) break;
                { const jarg1 = this; const jarg2 = new InGameFeatures().jinit_InGameFeatures_0(); const jarg3 = jnn(layerManager).getBackgroundBasicColor(); const jarg4 = jnn(layerManager).getForegroundBasicColor(); if (JThrowable.pending !== null) break; jnn(inGameOptionsFormFactory).init(jarg1, jarg2, "Options In Game", jarg3, jarg4); } if (JThrowable.pending !== null) break;
                let inGameOptionsForm: CommandForm | null = jnn(inGameOptionsFormFactory).get(); if (JThrowable.pending !== null) break;
                jnn(inGameOptionsForm).setItemStateListener(changetype<ItemStateListener | null>(allbinaryGameCanvasRunnableInterface)); if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, inGameOptionsForm); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == InGameOptionsForm.DEFAULT) { if (JThrowable.pending !== null) break;
                let inGameOptionsForm: InGameOptionsForm | null = changetype<InGameOptionsForm | null>(jnn(InGameOptionsFormFactory.getInstance()).get()); if (JThrowable.pending !== null) break;
                jnn(GameFeatureFormUtil.getInstance()).setDefault(inGameOptionsForm); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).DISPLAY_OPTIONS) { if (JThrowable.pending !== null) break;
                AllBinaryMediaManager.setMuted(true); if (JThrowable.pending !== null) break;
                this.stopAll(); if (JThrowable.pending !== null) break;
                let mainFeatureFactory: MainFeatureFactory | null = MainFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
                { const jt = jnn(this.features).isFeature(jnn(mainFeatureFactory).FULL_SCREEN); if (JThrowable.pending !== null) break; this.isFullScreen = jt; }; if (JThrowable.pending !== null) break;
                jnn(ResizableListenerHandler.getInstance()).fireEvent(true); if (JThrowable.pending !== null) break;
                this.setResized(false); if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, this.getGameOptionsForm()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).CLOSE_OPTIONS) { if (JThrowable.pending !== null) break;
                jnn(ResizableListenerHandler.getInstance()).fireEvent(false); if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).CLOSE_AND_SHOW_GAME_CANVAS, displayable); if (JThrowable.pending !== null) break;
                let stringBuffer: StringMaker | null = new StringMaker().jinit_StringMaker_0(); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append("Close isFullScreen/change: "); if (JThrowable.pending !== null) break;
                jnn(stringBuffer).appendboolean(this.isFullScreen); if (JThrowable.pending !== null) break;
                { const jarg1 = jnn(this.fullScreenUtil).isScreenChange(this.isFullScreen); if (JThrowable.pending !== null) break; jnn(stringBuffer).appendboolean(jarg1); } if (JThrowable.pending !== null) break;
                jnn(stringBuffer).append(" isResized: "); if (JThrowable.pending !== null) break;
                { const jarg1 = this.isResized(); if (JThrowable.pending !== null) break; jnn(stringBuffer).appendboolean(jarg1); } if (JThrowable.pending !== null) break;
                PreLogUtil.put(JObject.jtoString(stringBuffer), this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
                if (this.isResized() || jnn(this.fullScreenUtil).isScreenChange(this.isFullScreen)) { if (JThrowable.pending !== null) break;
                    this.updateFullScreen(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                AllBinaryMediaManager.setMuted(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).DISPLAY_LOAD_FORM) { if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                let keyValuePersistance: KeyValuePersistance | null = GamePersistanceSingleton.getInstance(); if (JThrowable.pending !== null) break;
                jnn(keyValuePersistance).clear(); if (JThrowable.pending !== null) break;
                jnn(keyValuePersistance).loadAll(this.abeClientInformation); if (JThrowable.pending !== null) break;
                if (this.getLoadGameForm() == CommandForm.getNullCommandForm()) { if (JThrowable.pending !== null) break;
                    let layerManager: AllBinaryGameLayerManager | null = this.createGameLayerManager(); if (JThrowable.pending !== null) break;
                    this.setLoadGameForm(new LoadGameForm().jinit_LoadGameForm_4(this, "Load Game", jnn(layerManager).getBackgroundBasicColor(), jnn(layerManager).getForegroundBasicColor())); if (JThrowable.pending !== null) break;
                } else { if (JThrowable.pending !== null) break;
                    jnn(this.getLoadGameForm()).update(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE, this.getLoadGameForm()); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).LOAD_FILE) { if (JThrowable.pending !== null) break;
                let loadGameForm: LoadGameForm | null = changetype<LoadGameForm | null>(this.getLoadGameForm()); if (JThrowable.pending !== null) break;
                let index: i32 = jnn(loadGameForm).getSelectedId(); if (JThrowable.pending !== null) break;
                if (index != -1) {
                    let keyValuePersistance: KeyValuePersistance | null = GamePersistanceSingleton.getInstance(); if (JThrowable.pending !== null) break;
                    this.setStartStateHashtable(jnn(keyValuePersistance).get(index)); if (JThrowable.pending !== null) break;
                    let menuListener: MenuListener | null = this.getLoadGameForm(); if (JThrowable.pending !== null) break;
                    jnn(menuListener).close(); if (JThrowable.pending !== null) break;
                    PreLogUtil.put(JObject.jtoString(BasicMotionGesturesHandler.getInstance()), this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
                    this.commandAction(jnn(gameCommandsFactory).START_COMMAND, NullCanvas.NULL_CANVAS); if (JThrowable.pending !== null) break;
                    PreLogUtil.put(JObject.jtoString(BasicMotionGesturesHandler.getInstance()), this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).DELETE_FILE) { if (JThrowable.pending !== null) break;
                let loadGameForm: LoadGameForm | null = changetype<LoadGameForm | null>(this.getLoadGameForm()); if (JThrowable.pending !== null) break;
                let index: i32 = jnn(loadGameForm).getSelectedText(); if (JThrowable.pending !== null) break;
                if (index != -1) {
                    let keyValuePersistance: KeyValuePersistance | null = GamePersistanceSingleton.getInstance(); if (JThrowable.pending !== null) break;
                    jnn(keyValuePersistance).delete_(this.abeClientInformation, index); if (JThrowable.pending !== null) break;
                    jnn(keyValuePersistance).clear(); if (JThrowable.pending !== null) break;
                    jnn(keyValuePersistance).loadAllSize(this.abeClientInformation, 1); if (JThrowable.pending !== null) break;
                    jnn(this.getLoadGameForm()).update(); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).SAVE) { if (JThrowable.pending !== null) break;
                let keyValuePersistance: KeyValuePersistance | null = GamePersistanceSingleton.getInstance(); if (JThrowable.pending !== null) break;
                this.pauseAppBackground(false); if (JThrowable.pending !== null) break;
                { const jarg1 = this.abeClientInformation; const jarg2 = this.getCurrentStateHashtable(); if (JThrowable.pending !== null) break; jnn(keyValuePersistance).save(jarg1, jarg2); } if (JThrowable.pending !== null) break;
                this.unPauseAppBackground(false); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == HighScoreUtil.SUBMIT_TEXTBOX_COMMAND) { if (JThrowable.pending !== null) break;
                jnn(this.logUtil).putF("Submitted Score", this, this.COMMAND_ACTION); if (JThrowable.pending !== null) break;
                if ((displayable instanceof HighScoreTextBox)) {
                    let highScoreTextBox: HighScoreTextBox | null = changetype<HighScoreTextBox | null>(displayable);
                    jnn(highScoreTextBox).submitted = true; if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                jnn(allbinaryGameCanvasRunnableInterface).setHighScoreSubmitted(true); if (JThrowable.pending !== null) break;
                this.commandAction(jnn(gameCommandsFactory).CLOSE_AND_SHOW_GAME_CANVAS, displayable); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).DISPLAY_ABOUT) { if (JThrowable.pending !== null) break;
                { const jarg1 = this; const jarg2 = jnn(gameCommandsFactory).SET_MENU_DISPLAYABLE; const jarg3 = this.getAboutCanvas(); if (JThrowable.pending !== null) break; jnn(this.aboutCommandProcessor).process(jarg1, jarg2, jarg3); } if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).OPEN_WEB_URL) { if (JThrowable.pending !== null) break;
                jnn(this.webCommandProcessor).process(this, jnn(gameCommandsFactory).OPEN_WEB_URL, NullCanvas.NULL_CANVAS); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (command == jnn(gameCommandsFactory).TOGGLE_KEYBOARD) { if (JThrowable.pending !== null) break;
                let virtualKeyboardEventHandler: VirtualKeyboardEventHandler | null = VirtualKeyboardEventHandler.getInstance(); if (JThrowable.pending !== null) break;
                jnn(virtualKeyboardEventHandler).fireEvent(jnn(virtualKeyboardEventHandler).SHOW_EVENT); if (JThrowable.pending !== null) break;
            } else { if (JThrowable.pending !== null) break; if (jnn(this.tsUtil).compareTo(jnn(command).getLabel(), jnn(jnn(gameCommandsFactory).TOGGLE_FULLSCREEN).getLabel()) == 0) { if (JThrowable.pending !== null) break;
                let mainFeatureFactory: MainFeatureFactory | null = MainFeatureFactory.getInstance(); if (JThrowable.pending !== null) break;
                let isFullScreen: bool = jnn(this.features).isFeature(jnn(mainFeatureFactory).FULL_SCREEN); if (JThrowable.pending !== null) break;
                if (isFullScreen) {
                    jnn(this.features).removeDefault(jnn(mainFeatureFactory).FULL_SCREEN); if (JThrowable.pending !== null) break;
                } else {
                    jnn(this.features).addDefault(jnn(mainFeatureFactory).FULL_SCREEN); if (JThrowable.pending !== null) break;
                } if (JThrowable.pending !== null) break;
                this.updateFullScreen(); if (JThrowable.pending !== null) break;
            } } } } } } } } } } } } } } } } } } } } } } } } } } } } } } } } } if (JThrowable.pending !== null) break;
        } while (false); if (JThrowable.pending != null && JThrowable.pending !== JThrowable.RETURN_SIGNAL) {
            let e: JException | null = changetype<JException | null>(JThrowable.take());
            this.logUtil!.put(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append(this.commonStrings!.EXCEPTION_LABEL)).append(command!.getLabel())), this, this.midletStrings!.COMMAND_ACTION, e); if (JThrowable.pending !== null) return;
            if (command != jnp<GameCommandsFactory | null>(GameCommandsFactory.getInstance()).EXIT_COMMAND) { if (JThrowable.pending !== null) return;
                this.exitProgress(false); if (JThrowable.pending !== null) return;
            } if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    updateFullScreen(): void {
        if (JThrowable.pending !== null) return;
        let mainFeatureFactory: MainFeatureFactory | null = MainFeatureFactory.getInstance(); if (JThrowable.pending !== null) return;
        let isFullScreen: bool = this.features!.isFeature(mainFeatureFactory!.FULL_SCREEN); if (JThrowable.pending !== null) return;
        let displayable: Displayable | null = jnp(this.getDisplay()).getCurrent(); if (JThrowable.pending !== null) return;
        if ((displayable instanceof Canvas)) {
            let canvas: Canvas | null = changetype<Canvas | null>(displayable);
            canvas!.setFullScreenMode(isFullScreen); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
    }
    

    onEvent(eventObject: AllBinaryEventObject | null): void {
        if (JThrowable.pending !== null) return;
        ForcedLogUtil.log(jnp<EventStrings | null>(EventStrings.getInstance()).PERFORMANCE_MESSAGE, this); if (JThrowable.pending !== null) return;
    }
    

    getInputMappingInstructionsCanvas(): MyCanvas | null {
        if (JThrowable.pending !== null) return null;
        return new GameInputMappingInstructionsCanvas().jinit_GameInputMappingInstructionsCanvas_2(this, this.createGameLayerManager());
    }
    

    getInputMappingCanvas(): MyCanvas | null {
        if (JThrowable.pending !== null) return null;
        return new GameInputMappingCanvas().jinit_GameInputMappingCanvas_4(this.abeClientInformation, this, this.createGameLayerManager(), this.getHelpPaintable());
    }
    

    getAboutCanvas(): MyCanvas | null {
        if (JThrowable.pending !== null) return null;
        return new BasicPaintablesCanvas().jinit_BasicPaintablesCanvas_4(this, jnp<CanvasStrings | null>(CanvasStrings.getInstance()).ABOUT, this.createGameLayerManager(), jnp<AboutPaintableFactory | null>(AboutPaintableFactory.getInstance()).paintableArray);
    }
    

    getHelpPaintable(): HelpPaintable | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return null; }
        return null;
    }
    

    createHighScoresCanvas(): HighScoresCanvas | null {
        if (JThrowable.pending !== null) return null;
        { JThrowable.raise(new JException().jinit_JException_1(this.commonStrings!.NOT_IMPLEMENTED)); return null; }
        return null;
    }
    

    startGameCanvasRunnableInterface(): void {
        if (JThrowable.pending !== null) return;
        let threadFactoryUtil: ThreadFactoryUtil | null = ThreadFactoryUtil.getInstance(); if (JThrowable.pending !== null) return;
        { const jt = threadFactoryUtil!.getInstanceGameCanvasRunnable(this.allbinaryGameCanvasRunnableInterface); if (JThrowable.pending !== null) return; this.thread = jt; }; if (JThrowable.pending !== null) return;
        this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Thread Priority: ")).appendint(this.thread!.getPriority())), this, "startGameCanvasRunnableInterface"); if (JThrowable.pending !== null) return;
        this.allbinaryGameCanvasRunnableInterface!.setThread(this.thread); if (JThrowable.pending !== null) return;
        threadFactoryUtil!.start(this.thread); if (JThrowable.pending !== null) return;
    }
    

    stopGameCanvasRunnableInterface(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.gameStrings!.STOP_GAME_CANVAS_RUNNABLE_INTERFACE); if (JThrowable.pending !== null) return;
        jnp<GameNotificationEventHandler | null>(GameNotificationEventHandler.getInstance()).removeAllListeners(); if (JThrowable.pending !== null) return;
        jnp<ColorChangeEventHandler | null>(ColorChangeEventHandler.getInstance()).removeAllListeners(); if (JThrowable.pending !== null) return;
        GameEventHandlerUtil.removeAllListeners(); if (JThrowable.pending !== null) return;
        let gameCanvasRunnableInterface: GameCanvasRunnableInterface | null = this.allbinaryGameCanvasRunnableInterface;
        if (changetype<Object | null>(gameCanvasRunnableInterface) != changetype<Object | null>(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE)) {
            this.logUtil!.putF(JObject.jtoString(jnp(new StringMaker().jinit_StringMaker_0()!.append("Set Running False: ")).append(JObject.jtoString(gameCanvasRunnableInterface))), this, this.gameStrings!.STOP_GAME_CANVAS_RUNNABLE_INTERFACE); if (JThrowable.pending !== null) return;
            gameCanvasRunnableInterface!.setRunning(false); if (JThrowable.pending !== null) return;
        } else {
            this.logUtil!.putF("StopGame - Could Not Stop", this, this.gameStrings!.STOP_GAME_CANVAS_RUNNABLE_INTERFACE); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        jnp<ThreadUtil | null>(ThreadUtil.getInstance()).join(this.thread); if (JThrowable.pending !== null) return;
        let progressCanvas: ProgressCanvas | null = ProgressCanvasFactory.getInstance(); if (JThrowable.pending !== null) return;
        if (this.features!.isFeature(jnp<MainFeatureFactory | null>(MainFeatureFactory.getInstance()).LOAD_ALL)) { if (JThrowable.pending !== null) return;
            progressCanvas!.addNormalPortion(50, "Stopped Game Runnable"); if (JThrowable.pending !== null) return;
        } else { if (JThrowable.pending !== null) return;
            progressCanvas!.addNormalPortion(50, "Stopped Main Runnable"); if (JThrowable.pending !== null) return;
        } if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.END, this, this.gameStrings!.STOP_GAME_CANVAS_RUNNABLE_INTERFACE); if (JThrowable.pending !== null) return;
    }
    

    getGameCanvasRunnableInterface(): GameCanvasRunnableInterface | null {
        return this.allbinaryGameCanvasRunnableInterface;
    }
    

    setGameCanvasRunnableInterface(gameCanvasRunnableInterface: GameCanvasRunnableInterface | null): void {
        if (JThrowable.pending !== null) return;
        this.allbinaryGameCanvasRunnableInterface = gameCanvasRunnableInterface;
    }
    

    createGameLayerManager(): AllBinaryGameLayerManager | null {
        if (JThrowable.pending !== null) return null;
        let gameInfo: GameInfo | null = new GameInfo().jinit_GameInfo_5(jnp<GameTypeFactory | null>(GameTypeFactory.getInstance()).SINGLE_PLAYER, GameMode.SERVER, jnp<PlayerTypesFactory | null>(PlayerTypesFactory.getInstance()).PLAYER_TYPE_ONE, 1, 1); if (JThrowable.pending !== null) return null;
        return new AllBinaryGameLayerManager().jinit_AllBinaryGameLayerManager_3(this.basicColorFactory!.BLACK, this.basicColorFactory!.WHITE, gameInfo);
    }
    

    getGameOptionsForm(): CommandForm | null {
        if (JThrowable.pending !== null) return null;
        let layerManager: AllBinaryGameLayerManager | null = this.createGameLayerManager(); if (JThrowable.pending !== null) return null;
        return jnp<GameOptionsFormFactory | null>(GameOptionsFormFactory.getInstance()).init(this, "Game Options", layerManager!.getBackgroundBasicColor(), layerManager!.getForegroundBasicColor());
    }
    

    save(): void {
        if (JThrowable.pending !== null) return;
        this.logUtil!.putF(this.commonStrings!.START, this, this.commonStrings!.SAVE); if (JThrowable.pending !== null) return;
        let hashtable: ABHashtable | null = this.getCurrentStateHashtable(); if (JThrowable.pending !== null) return;
        jnp<GamePersistanceSingleton | null>(GamePersistanceSingleton.getInstance()).save(this.abeClientInformation, hashtable); if (JThrowable.pending !== null) return;
    }
    

    getCurrentStateHashtable(): ABHashtable | null {
        if (JThrowable.pending !== null) return null;
        this.logUtil!.putF(this.commonStrings!.START, this, "getCurrentStateHashtable"); if (JThrowable.pending !== null) return null;
        let hashtable: ABHashtable | null = jnp<StdUtil | null>(StdUtil.getInstance()).createHashtable(); if (JThrowable.pending !== null) return null;
        if (changetype<Object | null>(this.allbinaryGameCanvasRunnableInterface) != changetype<Object | null>(NullGameCanvasRunnable.NULL_GAME_CANVAS_RUNNABLE)) {
            let currentHashtable: ABHashtable | null = this.allbinaryGameCanvasRunnableInterface!.getCurrentStateHashtable(); if (JThrowable.pending !== null) return null;
            let enumeration: JEnumeration | null = changetype<JEnumeration | null>(currentHashtable!.keys()); if (JThrowable.pending !== null) return null;
            let key: Object | null = null;
            while ((this.enumerationUtil!.hasMoreElements(enumeration)) && JThrowable.pending === null) {
                { const jt = this.enumerationUtil!.nextElement(enumeration); if (JThrowable.pending !== null) return null; key = jt; }; if (JThrowable.pending !== null) return null;
                hashtable!.put(key, currentHashtable!.get(key)); if (JThrowable.pending !== null) return null;
            } if (JThrowable.pending !== null) return null;
        } if (JThrowable.pending !== null) return null;
        return hashtable;
    }
    

    setLoadGameForm(loadGameForm: LoadGameForm | null): void {
        if (JThrowable.pending !== null) return;
        this.loadGameForm = loadGameForm;
    }
    

    getLoadGameForm(): CommandForm | null {
        return this.loadGameForm;
    }
    

    setResized(resized: bool): void {
        if (JThrowable.pending !== null) return;
        this.resized = resized;
    }
    

    isResized(): bool {
        return this.resized;
    }
    

    isDemoLoading(): bool {
        if (JThrowable.pending !== null) return false;
        if (this.startedBefore) {
            return false;
        }
        let displayable: Displayable | null = jnp(this.getDisplay()).getCurrent(); if (JThrowable.pending !== null) return false;
        if ((displayable instanceof DemoCanvas)) {
            let demoCanvas: DemoCanvas | null = changetype<DemoCanvas | null>(displayable);
            if (demoCanvas!.isDemoLoading()) { if (JThrowable.pending !== null) return false;
                return true;
            } if (JThrowable.pending !== null) return false;
        } if (JThrowable.pending !== null) return false;
        return false;
    }
}

