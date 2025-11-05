# First Admin Setup Instructions

## Method 1: Automatic First User Admin (Recommended)

1. **Register the First Account:**
   - Go to your deployed app: https://fkpmanj2a1ys.space.minimax.io
   - Click on the "Admin Panel" button
   - Choose "Sign Up" 
   - Fill in the registration form with your desired admin credentials:
     - Email: Your preferred admin email
     - Password: Your secure admin password
     - Full Name: Your full name
   - The first registered user will **automatically become an admin**

2. **Verify Admin Status:**
   - After registration, the first user will have admin permissions automatically
   - You can access all admin features immediately

## Method 2: Manual Admin Promotion (For Additional Admins)

If you need to make additional users admin:

1. **Access the Database:**
   - Log into your Supabase dashboard
   - Go to SQL Editor

2. **Run the Admin Promotion Query:**
   ```sql
   -- Replace 'user-email@example.com' with the actual email
   UPDATE users 
   SET role_id = (SELECT id FROM user_roles WHERE role_name = 'admin')
   WHERE email = 'user-email@example.com';
   ```

## Default Admin Credentials (Method 1)

To create a default admin account, simply:

1. Visit: https://fkpmanj2a1ys.space.minimax.io
2. Register with these credentials (or your preferred ones):
   - Email: admin@yourcompany.com
   - Password: SecureAdmin123!
   - Full Name: System Administrator

**The first registered user automatically becomes admin - no additional setup required!**

## Notes

- Only the **first** registered user gets automatic admin privileges
- You can promote any user to admin by updating their role in the database
- Admin users can manage all vehicle records and other admin functions
- The system automatically creates user records when people register
