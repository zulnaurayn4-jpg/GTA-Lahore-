LAHORE DRIVE - build an APK and a Windows EXE

This zip is source code. Nothing needs installing if you build on GitHub (free account).

1. Extract the zip.
2. On github.com create a new repository.
3. Click "uploading an existing file", drag in everything inside the "Lahore Drive" folder, then commit.
4. Click "Add file" > "Create new file". Type this name exactly:
      .github/workflows/build.yml
   Paste in the whole contents of build.yml, then commit.
   (Skip this if the .github folder already appears in your repository.)
5. Open the "Actions" tab and wait for "Build Lahore Drive" to finish with green ticks.
6. Open that run. Under "Artifacts" download:
      LahoreDrive-Android  (contains app-debug.apk)
      LahoreDrive-Windows  (contains the .exe)

Install on Android: unzip, copy the APK to the phone, open it, and allow
installing from that source.

The APK is a debug build for testing. Publishing on Google Play needs a signed release build.
Windows may warn about an unknown publisher because the EXE is not signed.
