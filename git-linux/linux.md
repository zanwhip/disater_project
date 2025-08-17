Day 1: Linux Training
Introduction to Open Source Software
Definitions: Closed vs. Open vs. Free Source
Source Code Access:

Closed Source: Source code cannot be viewed or modified.
Open Source: Source code can be viewed, modified, and redistributed.
Free Software: Source code can be viewed, modified, and redistributed.

Licensing:

Closed Source: Proprietary licenses.
Open Source: OSS licenses such as GPL, MIT, Apache, etc.
Free Software: Free licenses like GPL (Free Software Foundation).

Freedom of Use:

Closed Source: Restricted; often requires payment or licensing.
Open Source: Usually free; minimal restrictions on use.
Free Software: Completely free to use for any purpose.

Freedom to Modify & Distribute:

Closed Source: No.
Open Source: Yes.
Free Software: Yes.

Cost:

Closed Source: Typically paid.
Open Source: Usually free.
Free Software: Free.

Community Development:

Closed Source: Closed; controlled by a company.
Open Source: Open; community-driven contributions.
Free Software: Open; encourages community development.

Key Focus

Open Source Software: Emphasizes practicality, technical efficiency, and development model.
Free Software: Focuses on user freedom and software usage rights.

Freedoms

Open Source Software: Allows use, modification, and redistribution.
Free Software: Emphasizes four freedoms: run, study, redistribute, and improve.

Representative Organizations

Open Source Software: Open Source Initiative (OSI).
Free Software: Free Software Foundation (FSF).

Software Examples

Closed Source: Microsoft Windows, Adobe Photoshop, macOS.
Open Source: Mozilla Firefox, VLC Media Player, GIMP.
Free Software: GNU Compiler (GCC), Emacs, Debian GNU/Linux.

Choosing an Open Source License

Consider the project’s goals, community involvement, and distribution requirements.
Common licenses:
GPL: Copyleft, ensures derivative works remain open.
MIT: Permissive, minimal restrictions.
Apache: Permissive with patent protection.




Introduction to Linux
Linux is an open-source operating system that functions similarly to UNIX.

Linux is the kernel; the full operating system combines the Linux kernel with GNU software, often referred to as GNU/Linux.
Features:
Free.
Secure and stable.
Suitable for servers, programming, security, and embedded systems.



Choosing the Right Distribution (Distro)

Beginners: Ubuntu, Linux Mint, Zorin OS.
Advanced Users: Debian, Fedora, Arch Linux.
Servers: Debian, Ubuntu Server, CentOS Stream, Rocky Linux.
Low-Spec Systems: Lubuntu, Puppy Linux, antiX.
Security: Kali Linux, Tails, Qubes OS.


Command-Line Execution
The File System

/: Root directory.
/home: Contains user home directories.
/etc: System configuration files.
/bin, /sbin: Essential system programs.
/usr: Additional installed software.
/var: Variable data (logs, cache).
/tmp: Temporary files.
/dev: Device files.
/proc: Virtual system information.

Essential Commands

ls: List directory contents.
cd: Change directory.
pwd: Display current working directory.
mkdir: Create a directory.
rm: Remove files or directories.
mv: Move or rename files.
cp: Copy files.
touch: Create an empty file.
cat, less: View file contents.
sudo: Run commands with admin privileges.
chmod, chown: Change file permissions/ownership.
ps, top: Manage processes.
df, du: Check disk usage.


Text Editors
vi is a classic Linux text editor, operated entirely via the keyboard without a mouse.
Three Main Modes in vi
Normal Mode (Default)

Used for navigation, deletion, copying, pasting, and switching modes.
Common commands:
dd: Delete a line.
yy: Copy a line.
p: Paste.
u: Undo.
/keyword: Search.


Press Esc to ensure you’re in this mode.

Insert Mode

Allows typing text like a regular editor.
Enter Insert Mode from Normal Mode:
i: Insert at cursor position.
I: Insert at the beginning of the line.
a: Insert after the cursor.
A: Insert at the end of the line.
o: Open a new line below.
O: Open a new line above.


Displays -- INSERT -- on the screen.
Press Esc to return to Normal Mode.

Command Mode

Enter by typing : from Normal Mode.
Common commands:
:w: Save the file.
:q: Quit.
:wq or ZZ: Save and quit.
:q!: Quit without saving.




System Administrator
1. Basic Tasks

Secure Login: Use a regular user account, avoid logging in directly as root to reduce risks (e.g., rm -rf / can delete the entire system).
Accessing Root:
su: Switch to root with su - root or su - (requires root password). Use - to run root’s full login scripts.
sudo: Execute commands with root privileges without needing the root password, configured in /etc/sudoers (e.g., sudo id). Requires the current user’s password.



2. Checking Disk Usage

df -h: Displays partition usage (e.g., /boot, /usr, /home, /tmp).
du -sh: Shows directory size (e.g., du -sh /usr/sbin).

3. Software Management
Package Managers:

Red Hat (CentOS, Fedora): yum, rpm.
Debian (Ubuntu, Mint): apt-get, dpkg.
SUSE: zypper, rpm.

Search for Software:

Red Hat: yum search <keyword> (e.g., yum search editor).
Debian: apt-get install <package-name>.
SUSE: zypper search -t <keyword>.

Install Software:

Red Hat: yum install <package-name> (e.g., yum install kernel-doc).
Debian: apt-get install <package-name>.
SUSE: zypper install <package-name>.

Remove Software:

Red Hat: yum remove <package-name>.
Debian: apt-get remove or apt-get purge <package-name>.
SUSE: zypper remove <package-name>.

4. User Account Management

Add User: useradd <username> (e.g., useradd julia). Use -d and -m to create a home directory if needed.
Set Password: passwd <username> (e.g., passwd julia).
Modify User: usermod (e.g., usermod -s /bin/tcsh julia to change shell).
Delete User: userdel -r <username> (deletes user and home directory).

5. Group Management

Create Group: groupadd <group-name> (e.g., groupadd staff).
Add User to Group: usermod -a -G <group-name> <username> (e.g., usermod -a -G staff sarah). Use -a to avoid removing other secondary groups.
Delete Group: Check files owned by the group with find / -group <group-name>, change ownership with chgrp, then delete with groupdel <group-name>.
